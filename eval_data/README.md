# Per-task evaluation data

This directory contains data assets only. No website frontend files are changed.
The current root frontend does not fetch this new JSON yet; its integration can
read the following files without changing their format.

## Entry points

- `per_task_metrics.json`: the requested `updated_at` / `tracks` contract, with
  `sim`, `dex`, `tac`, and `real` objects. Rates and scores use the 0–100 scale.
- `per_episode_metrics.json`: every judged episode's success, progress score,
  stage completion flags, points, and completion time in seconds.
- `models.json`: display names and availability for the prescribed model IDs.
- `tasks.json`: task descriptions, source IDs, and ordered stage definitions.
- `rollouts.json`: representative-episode identity, source and output SHA256,
  encoding properties, duration, and byte size for each MP4.
- `provenance.json`: source snapshot SHA256, metric definitions, rounding,
  source checkpoint IDs, and the reviewed source-to-website task mapping.
- `coverage.json`: available coverage, pending five-finger cases, and gaps.
- `rollouts/<model-id>/<task-id>.mp4`: the compressed representative recordings.

Example from a page at the repository root:

```js
const { tracks } = await fetch('eval_data/per_task_metrics.json').then(r => {
  if (!r.ok) throw new Error(`Evaluation data: HTTP ${r.status}`);
  return r.json();
});
const task = tracks.sim['xiaomi-r1'].H01;
// task.video is root-page-relative, or null when no video is available.
```

## Coverage and missing records

The supplied evaluation snapshot is dated **2026-12-04 09:32:15**; the data export
is dated **2026-12-05**. It contains:

| Track | Model IDs with verified scores | Model × task pairs | Judged episodes |
| --- | ---: | ---: | ---: |
| Main (`sim`) | 6 | 240 | 4,800 |
| Tac (`tac`) | 4 tactile configurations | 16 | 320 |
| Dex (`dex`) | 0 | 0 | 0 |
| Real (`real`) | 0 | 0 | 0 |

The six base models are Xiaomi-Robotics-1, Fast-WAM, π0.5, XR-1, Ψ0, and
GR00T N1.7. The four additional IDs are `xr1-tac0`, `xr1-tac1`, `psi0-tac0`,
and `psi0-tac1`. These constitute **256 scored model × task records** over
**40 distinct task IDs**, with **256 representative videos**.

GPT-6-Astra per-task/episode logs and real-world raw evaluation records were not
present in the supplied source. The 16 five-finger configuration × task groups
(320 planned episodes) have no judgments and are marked `input_unverified`. Accordingly,
Dex and Real remain empty, and missing rows are listed in `coverage.json`.
Missing/unverified scores must be displayed as unavailable, not as zero.
Published paper leaderboard values are not substituted for these raw records.

## Task descriptions take precedence over source numbering

Main task IDs follow this website's `allTasks` descriptions. **25 source task
IDs require remapping**. For example, source H07 is the washing-machine task
and becomes website H04; source H04 is the soap-bottle task and becomes H05.
The complete reviewed task-ID mapping and English stage definitions are retained.

The four tactile tasks map from source `I01/H04/O02/R05` to the required
`I01/H05/O03/R06`: sprocket transfer, soap bottle, marker pickup, and returning
a drink to the shelf. Model IDs follow the request's canonical IDs rather than
the frontend's older aliases such as `xr1-dex3-tac1`.

## Aggregation and videos

SR = 100 × successes / judged episodes. PS is the mean of the original,
unrounded episode scores. Stage rates are the percentage of judged episodes
completing each stage, ordered as in `tasks.json`. Aggregation uses original
precision and is rounded to one decimal place with decimal `ROUND_HALF_UP`.
Episode points and completion times in the detail export are also rounded for
display; they are not the inputs used to recompute aggregate PS.

Each MP4 is an existing trajectory replay recording of one scored rollout,
selected by minimum distance from the **unrounded mean task PS**; ties prefer
shorter source duration, then smaller episode number. It is an example episode,
not a video of all 20 trials or evidence that all trials succeeded. Identity,
score, verdict, and source SHA256 are checked before encoding. All 5,120 judged
episode records remain available in the detail JSON.
Stage completion times retain the original phase timestamp. Seek in the video
to `max(0, completed_at_s - score_time_offset_s)`, using the selected clip's
`score_time_offset_s` from `rollouts.json`.

Encoding preserves the full timeline, uses H.264, width 640, 20 fps, yuv420p,
no audio, and `+faststart`. It starts at CRF 28 / medium, using a duration-aware
VBV budget to keep each file at or below 1,500,000 bytes. Short/simple clips
use a lower CRF when needed to use more of the quality budget. No Git LFS or
external video host is required.

## Validation

From a checkout, with Python 3 and `ffprobe` on PATH:

```sh
python eval_data/validate.py --require-ffprobe
```

This checks UTF-8 JSON, duplicate keys, finite one-decimal numbers, model/task
IDs, episode reconciliation, video references, SHA256, size, full duration,
H.264/yuv420p/20 fps, absence of audio, and MP4 faststart box order. Changes
outside `eval_data/` must be checked independently with Git before merging.
