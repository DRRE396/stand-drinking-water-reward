# Stand&drinking water Reward

Stand&drinking water Reward is a tiny browser-based wellness companion for the OpenAI Build Week submission. It reminds people to stand and hydrate, lets them record one-click check-ins, and turns consistent habits into exclusive badges, streaks, and cumulative points.

## Run locally

No build step or dependencies are required:

```bash
python3 -m http.server 8030
```

Open <http://127.0.0.1:8030>.

## Demo flow

1. Click **I just stood up** or **I just drank water**.
2. Watch the daily progress, points balance, lifetime hydration, and badge shelf update.
3. Click **Snooze 10 min** to preview the reminder state.
4. Use the navigation to preview the check-ins, progress, rewards, badges, and settings states.

The demo stores its state in `localStorage`, so check-ins persist after a refresh.

## How Codex and GPT-5.6 were used

Codex was used to turn the product idea into the runnable interface, write the HTML/CSS/JavaScript implementation, add the local persistence and interaction logic, and review the responsive layout. Before submitting, replace this section with the exact `/feedback` Session ID and the exact model/version details from the actual build session. Do not claim a model or session that was not used.

## Submission notes

* The app is intentionally self-contained so judges can run it immediately.

* The public project URL can be a hosted copy of this folder, or the repository URL can be used with the local run instructions above.

* A real repository URL and the actual `/feedback` Session ID are still required by the event form.
