"""Validate the published data contract and every referenced rollout (stdlib only)."""
from pathlib import Path, PurePosixPath
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import date
import argparse, hashlib, json, math, shutil, struct, subprocess

HERE=Path(__file__).resolve().parent
REPO=HERE.parent
TASKS={'sim':{s+f'{i:02d}' for s in 'HORI' for i in range(1,11)},
       'dex':{f'S{i:02d}' for i in range(1,5)},
       'tac':{'I01','H05','O03','R06','S01','S02','S03','S04'},
       'real':{'RW1','RW2','RW3','RW4'}}

def no_duplicates(pairs):
    result={}
    for k,v in pairs:
        assert k not in result,('duplicate JSON key',k)
        result[k]=v
    return result

def invalid_number(value):raise ValueError('Non-finite JSON value: '+value)
def finite_values(obj):
    if isinstance(obj,float):assert math.isfinite(obj)
    elif isinstance(obj,dict):
        for value in obj.values():finite_values(value)
    elif isinstance(obj,list):
        for value in obj:finite_values(value)
def read(path):
    result=json.loads(path.read_text(encoding='utf-8'),object_pairs_hook=no_duplicates,parse_constant=invalid_number)
    finite_values(result)
    return result

def rate(value):
    assert type(value) in (int,float) and math.isfinite(value) and 0<=value<=100,value
    assert abs(value*10-round(value*10))<1e-7,('more than one decimal',value)

def atoms(path):
    with path.open('rb') as f:
        position=0;result=[];length=path.stat().st_size
        while position<length:
            head=f.read(8);assert len(head)==8
            size,kind=struct.unpack('>I4s',head)
            if size==1:size=struct.unpack('>Q',f.read(8))[0]
            elif size==0:size=length-position
            assert size>=8 and position+size<=length
            result.append(kind);position+=size;f.seek(position)
        return result

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--require-ffprobe',action='store_true');args=parser.parse_args()
    for path in HERE.rglob('*.json'):read(path)
    document=read(HERE/'per_task_metrics.json')
    assert set(document)=={'updated_at','tracks'}
    date.fromisoformat(document['updated_at'])
    assert set(document['tracks'])==set(TASKS)
    models=read(HERE/'models.json')['models']
    catalog=read(HERE/'tasks.json')['tracks']
    episodes=read(HERE/'per_episode_metrics.json')['tracks']
    rollouts=read(HERE/'rollouts.json')['videos']
    by_path={r['video']:r for r in rollouts}
    assert len(by_path)==len(rollouts)
    used=set();counts=Counter();episode_count=0
    for track,track_models in document['tracks'].items():
        assert set(track_models)==set(episodes[track])
        for model,records in track_models.items():
            assert model in models and model==model.lower()
            assert set(records)==set(episodes[track][model])
            for task,row in records.items():
                assert task in TASKS[track] and task in catalog[track]
                assert {'sr','episodes','video'}<=set(row)<= {'sr','ps','episodes','stage_rates','video'}
                if track!='real':assert 'ps' in row
                rate(row['sr'])
                if 'ps' in row:rate(row['ps'])
                assert type(row['episodes']) is int and row['episodes']>0
                for stage_rate in row.get('stage_rates',[]):rate(stage_rate)
                eps=episodes[track][model][task];assert len(eps)==row['episodes']
                assert len({e['episode'] for e in eps})==len(eps)
                assert abs(row['sr']-100*sum(e['success'] for e in eps)/len(eps))<.051
                if 'ps' in row:assert abs(row['ps']-sum(e['ps'] for e in eps)/len(eps))<=.10000001
                if row.get('stage_rates'):
                    stages=catalog[track][task]['stages']
                    assert len(stages)==len(row['stage_rates'])
                    for i,expected in enumerate(row['stage_rates']):
                        assert all(len(e['stages'])==len(stages) for e in eps)
                        assert abs(expected-100*sum(e['stages'][i]['completed'] for e in eps)/len(eps))<.051
                for e in eps:
                    assert type(e['success']) is bool
                    if 'ps' in e:
                        rate(e['ps'])
                        if 'stages' in e:assert abs(e['ps']-sum(s['points'] for s in e['stages']))<=len(e['stages'])*.051+.051
                    else:assert track=='real'
                if row['video'] is not None:
                    expected=f'eval_data/rollouts/{model}/{task}.mp4'
                    assert row['video']==expected and '..' not in PurePosixPath(expected).parts
                    assert expected in by_path and expected not in used
                    clip=by_path[expected]
                    assert (clip['track'],clip['model'],clip['task'])==(track,model,task)
                    selected=next(e for e in eps if e['episode']==clip['episode'])
                    assert selected.get('ps')==clip.get('ps') and selected['success']==clip['success']
                    for stage in selected.get('stages',[]):
                        if stage['completed_at_s'] is not None:
                            assert max(0,stage['completed_at_s']-clip['score_time_offset_s'])<=clip['source_duration_s']+.2
                    used.add(expected)
                counts[track]+=1;episode_count+=len(eps)
    assert used==set(by_path)
    assert {str(p.relative_to(REPO)).replace('\\','/') for p in (HERE/'rollouts').rglob('*.mp4')}==used
    ffprobe=shutil.which('ffprobe')
    if args.require_ffprobe:assert ffprobe,'ffprobe is required'
    def check_video(clip):
        path=REPO/clip['video']
        assert path.resolve().is_relative_to((HERE/'rollouts').resolve()) and path.is_file()
        assert path.stat().st_size==clip['bytes']<=1_500_000
        assert hashlib.sha256(path.read_bytes()).hexdigest()==clip['sha256']
        boxes=atoms(path);assert b'moov' in boxes and b'mdat' in boxes and boxes.index(b'moov')<boxes.index(b'mdat')
        if ffprobe:
            obj=json.loads(subprocess.check_output([ffprobe,'-v','error','-show_streams','-show_format','-of','json',str(path)]))
            streams=obj['streams'];assert len(streams)==1
            video=streams[0]
            assert video['codec_type']=='video' and video['codec_name']=='h264' and video['pix_fmt']=='yuv420p'
            assert video['width']==640 and video['height']%2==0 and video['avg_frame_rate']=='20/1'
            assert abs(float(obj['format']['duration'])-clip['source_duration_s'])<.15
        return path.stat().st_size
    with ThreadPoolExecutor(max_workers=4) as pool:sizes=list(pool.map(check_video,rollouts))
    report={'valid':True,'model_ids_with_scores':len({m for ms in document['tracks'].values() for m in ms}),
            'base_models_with_scores':len({models[m].get('base_model',m) for ms in document['tracks'].values() for m in ms}),
            'model_task_pairs_by_track':dict(counts),'judged_episodes':episode_count,'videos':len(sizes),
            'video_bytes':sum(sizes),'smallest_video_bytes':min(sizes,default=0),'largest_video_bytes':max(sizes,default=0),
            'ffprobe_verified':bool(ffprobe)}
    print(json.dumps(report,indent=2))
    return report

if __name__=='__main__':
    from validate_rounds import main as validate_with_rounds
    validate_with_rounds()
