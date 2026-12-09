## HumanoidDojo Official Leaderboard Submission

> **Required Order — Pull Request First, Application Second:** Once you open this Pull Request and confirm the automated CI check passes, please submit this PR URL and your contact handle privately via the **[Official Evaluation Application Form](https://rcnu7jvcjt7l.feishu.cn/share/base/form/shrcn28KNGIn94qGhPkyEyAPKte)**.

### 1. Policy Summary
- **Policy Display Name:** (e.g., `MyPolicy-v1`)
- **Lowercase Model Slug (`eval_data/`):** (e.g., `mypolicy-v1`)
- **Team / Organization:**
- **Approach Taxonomy:** `VLA` / `WAM` / `IL` / `Agent`
- **Evaluated Suites:**
  - [ ] `HumanoidDojo-Main` (40 tasks, 129 stages)
  - [ ] `HumanoidDojo-Dex` (4 tasks, 12 stages)
  - [ ] `HumanoidDojo-Tac` (Dex3-1 / Wuji Hand)

### 2. Reproducibility & Verification Artifacts
- **Paper / Technical Report URL:**
- **Inference Adapter / Training Code URL:**
- **Self-Hosted Checkpoints + `SHA256SUMS` URL** *(or API snapshot disclosure for closed-source API models)*:
- **Raw 50 Hz Trajectory Archive (`states.npz` + `outcome.json`) URL:**

### 3. Checklist
- [ ] `python3 eval_data/validate.py --require-ffprobe` passes with zero errors (see [Submission Packaging Guide](https://humanoiddojo.github.io/docs/#submission)).
- [ ] Our evaluation complies with the [Evaluation Integrity and Anti-Gaming Protocols](https://humanoiddojo.github.io/leaderboard/protocol/).
- [ ] After opening this PR, we will submit the PR link via the private [Official Evaluation Application Form](https://rcnu7jvcjt7l.feishu.cn/share/base/form/shrcn28KNGIn94qGhPkyEyAPKte).
