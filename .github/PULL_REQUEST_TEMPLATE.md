## HumanoidDojo Official Leaderboard Submission

> **Step 1 Required:** Before opening this Pull Request, please register your team and contact details privately via the **[Official Evaluation Application Form](https://rcnu7jvcjt7l.feishu.cn/share/base/form/shrcn28KNGIn94qGhPkyEyAPKte)** so the committee can follow up on verification.

### 1. Policy Summary
- **Policy Display Name:** (e.g., `MyPolicy-v1`)
- **Lowercase Model Slug (`eval_data/`):** (e.g., `mypolicy-v1`)
- **Team / Organization:**
- **Approach Taxonomy:** `VLA` / `WAM` / `IL` / `Agent`
- **Evaluated Suites:**
  - [ ] `HumanoidDojo-Main` (40 tasks, 129 stages, 20 rollouts/task)
  - [ ] `HumanoidDojo-Dex` (4 tasks, 12 stages, 20 rollouts/task)
  - [ ] `HumanoidDojo-Tac` (Dex3-1 / Wuji Hand, 20 rollouts/task)

### 2. Reproducibility & Verification Artifacts
- **Paper / Technical Report URL:**
- **Inference Adapter / Training Code URL (or `HumanoidDojo-Benchmark` PR):**
- **Self-Hosted Checkpoints + `SHA256SUMS` URL** *(or full API snapshot disclosure for closed-source API models)*:
- **Raw 50 Hz Trajectory Archive (`states.npz` + `outcome.json`) URL for offline `score.py` audit:**

### 3. Protocol & Automated Validation Checklist
- [ ] We have submitted **Step 1** via the private [Official Evaluation Application Form](https://rcnu7jvcjt7l.feishu.cn/share/base/form/shrcn28KNGIn94qGhPkyEyAPKte).
- [ ] `python3 eval_data/validate.py --require-ffprobe` passes locally with zero errors.
- [ ] Every rollout clip (`eval_data/rollouts/<slug>/<TASK>.mp4`) is deterministically selected (nearest to unrounded task mean PS), H.264 `yuv420p`, `640x480` @ `20 fps`, silent (`-an`), faststart (`moov` before `mdat`), and `<= 1.5 MB`.
- [ ] Our evaluation strictly complies with the [Evaluation Integrity and Anti-Gaming Protocols](https://humanoiddojo.github.io/leaderboard/protocol/) (no privileged simulator state, no rollout-feedback tuning, no per-task script routing or demonstration trajectory replay, and full open-source artifact release within 3 days of listing).
