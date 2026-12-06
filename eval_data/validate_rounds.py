"""Validate complete leaderboard rows, versioned rounds, and shared Dex/Tac clips."""
from pathlib import Path,PurePosixPath
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import date
import argparse,hashlib,json,shutil,subprocess
from validate import read,rate,atoms,TASKS

HERE=Path(__file__).resolve().parent
REPO=HERE.parent

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--require-ffprobe',action='store_true');args=parser.parse_args()
    for path in HERE.rglob('*.json'):read(path)
    models=read(HERE/'models.json')['models'];catalog=read(HERE/'tasks.json')['tracks']
    rollouts=read(HERE/'rollouts.json')['videos'];clips={c['video']:c for c in rollouts}
    assert len(clips)==len(rollouts)
    used=set();counts=Counter();round_counts=Counter();total_round_episodes=0

    def check_dataset(document,episodes,is_round=False):
        nonlocal total_round_episodes
        date.fromisoformat(document['updated_at']);assert set(document)=={'updated_at','tracks'}
        assert set(document['tracks'])==set(episodes['tracks'])==set(TASKS)
        pair_count=ep_count=pending_count=0
        for track,ms in document['tracks'].items():
            assert set(ms)==set(episodes['tracks'][track])
            for model,records in ms.items():
                assert model in models and model==model.lower()
                assert set(records)==set(episodes['tracks'][track][model])
                for task,row in records.items():
                    assert task in TASKS[track] and task in catalog[track]
                    assert {'sr','episodes','video'}<=set(row)<={'sr','ps','episodes','video','stage_rates'}
                    eps=episodes['tracks'][track][model][task]
                    assert type(row['episodes']) is int and row['episodes']==len(eps)>0
                    assert len({e['episode'] for e in eps})==len(eps)
                    unknown=[e for e in eps if e['success'] is None]
                    if unknown:
                        assert is_round and row['sr'] is None
                        assert all(e['terminal_status']=='REVIEW' for e in unknown)
                    else:
                        rate(row['sr']);assert abs(row['sr']-100*sum(e['success'] for e in eps)/len(eps))<.051
                    if 'ps' in row:
                        rate(row['ps']);assert abs(row['ps']-sum(e['ps'] for e in eps)/len(eps))<=.10000001
                    else:assert track=='real'
                    stage_rates=row.get('stage_rates',[])
                    if stage_rates:
                        assert len(stage_rates)==len(catalog[track][task]['stages'])
                        for i,pct in enumerate(stage_rates):
                            rate(pct);assert all(len(e['stages'])==len(stage_rates) for e in eps)
                            assert abs(pct-100*sum(e['stages'][i]['completed'] for e in eps)/len(eps))<.051
                    for e in eps:
                        assert type(e['success']) is bool or (is_round and e['success'] is None)
                        if 'terminal_status' in e:
                            status=e['terminal_status'];assert status in ['SUCCESS','FAILURE','REVIEW']
                            assert e['success']==({'SUCCESS':True,'FAILURE':False,'REVIEW':None}[status])
                        if 'ps' in e:
                            rate(e['ps']);assert abs(e['ps']-sum(s['points'] for s in e['stages']))<=len(e['stages'])*.051+.051
                            for s in e['stages']:
                                assert type(s['completed']) is bool;rate(s['points'])
                        else:assert track=='real'
                    if row['video'] is not None:
                        video=row['video'];assert video in clips and '..' not in PurePosixPath(video).parts
                        clip=clips[video]
                        alias=(track=='dex' and clip['track']=='tac' and clip['model']==model+'-tac0')
                        assert alias or (clip['track'],clip['model'])==(track,model)
                        assert clip['task']==task and video==f"eval_data/rollouts/{clip['model']}/{task}.mp4"
                        if alias:
                            tac_row=document['tracks']['tac'][clip['model']][task]
                            assert row==tac_row and eps==episodes['tracks']['tac'][clip['model']][task]
                        selected=next(e for e in eps if e['episode']==clip['episode'])
                        assert selected['success']==clip['success'] and selected.get('ps')==clip.get('ps')
                        for s in selected.get('stages',[]):
                            if s['completed_at_s'] is not None:
                                assert max(0,s['completed_at_s']-clip['score_time_offset_s'])<=clip['source_duration_s']+.2,(video,s)
                        used.add(video)
                    if not is_round:counts[track]+=1
                    pair_count+=1;ep_count+=len(eps);pending_count+=len(unknown)
        if is_round:
            total_round_episodes+=ep_count
            round_counts.update(pairs=pair_count,episodes=ep_count,pending_terminal_episodes=pending_count)

    complete=read(HERE/'per_task_metrics.json');complete_episodes=read(HERE/'per_episode_metrics.json')
    check_dataset(complete,complete_episodes)
    round_docs={}
    for root in sorted((HERE/'rounds').iterdir()):
        if not root.is_dir():continue
        doc=read(root/'per_task_metrics.json');eps=read(root/'per_episode_metrics.json')
        check_dataset(doc,eps,True);round_docs[root.name]=doc
        weights=read(root/'weights.json')['weights'];assert len(weights)==16
        coverage=read(root/'coverage.json')
        assert coverage['model_task_pairs']==64 and coverage['episodes']==1280
        assert coverage['scored_episodes']==1280
        assert sum(g['pending_episodes'] for g in coverage['groups'])==coverage['terminal_counts'].get('REVIEW',0)
        assert len({c['source_config'] for c in rollouts if c.get('round')==root.name})==16
        assert sum(c.get('round')==root.name for c in rollouts)==64
    pending=read(HERE/'pending_task_metrics.json')
    round_doc=round_docs[pending['round']]
    expected={(t,m,k) for t,ms in round_doc['tracks'].items() for m,rs in ms.items() for k,r in rs.items() if r['sr'] is None}
    actual={(t,m,k) for t,ms in pending['tracks'].items() for m,rs in ms.items() for k,r in rs.items()}
    assert expected==actual
    for t,m,k in actual:
        assert pending['tracks'][t][m][k]==round_doc['tracks'][t][m][k]
        assert k not in complete['tracks'][t].get(m,{})
    assert used==set(clips)
    assert {p.relative_to(REPO).as_posix() for p in (HERE/'rollouts').rglob('*.mp4')}==used
    probe=shutil.which('ffprobe')
    if args.require_ffprobe:assert probe,'ffprobe is required'
    def check_video(clip):
        file=REPO/clip['video'];assert file.resolve().is_relative_to((HERE/'rollouts').resolve())
        assert file.stat().st_size==clip['bytes']<=1_500_000
        if clip.get('round'):assert file.stat().st_size>=200_000
        assert hashlib.sha256(file.read_bytes()).hexdigest()==clip['sha256']
        boxes=atoms(file);assert boxes.index(b'moov')<boxes.index(b'mdat')
        if probe:
            obj=json.loads(subprocess.check_output([probe,'-v','error','-show_streams','-show_format','-of','json',str(file)]))
            assert len(obj['streams'])==1
            stream=obj['streams'][0]
            assert stream['codec_type']=='video' and stream['codec_name']=='h264' and stream['pix_fmt']=='yuv420p'
            assert stream['width']==640 and stream['height']%2==0 and stream['avg_frame_rate']=='20/1'
            assert abs(float(obj['format']['duration'])-clip['source_duration_s'])<.15
        return file.stat().st_size
    with ThreadPoolExecutor(max_workers=4) as pool:sizes=list(pool.map(check_video,rollouts))
    report={'valid':True,'complete_model_task_pairs_by_track':dict(counts),'versioned_rounds':len(round_docs),
            'new_round':dict(round_counts),'videos':len(sizes),'video_bytes':sum(sizes),'ffprobe_verified':bool(probe)}
    print(json.dumps(report,indent=2));return report

if __name__=='__main__':main()
