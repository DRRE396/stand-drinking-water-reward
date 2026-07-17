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

## How I used Codex and GPT-5.6

I built this project with OpenAI Codex in the main Codex thread for this submission. I started with the idea of a simple reminder for standing and drinking water. Codex helped me make the first working version and organize the project files.

GPT-5.6 was used through Codex to help plan the user flow, write the HTML, CSS, and JavaScript, and check the interaction after the page was running. I decided to keep the project simple, with two main check-in buttons, daily progress, points, streaks, and special badges.

The final demo is a small static web app. It uses browser localStorage, so it does not need a backend. I tested it in Chrome by clicking the stand and drink buttons, checking that the progress and points changed, and refreshing the page to see if the data stayed there.

Codex was useful because it helped me make a working version quickly and find small layout and interaction problems. The project is still a simple prototype, but it shows the main idea clearly.

## Submission notes

* The app is intentionally self-contained so judges can run it immediately.

* The public project URL can be a hosted copy of this folder, or the repository URL can be used with the local run instructions above.

* A real repository URL and the actual `/feedback` Session ID are still required by the event form.
