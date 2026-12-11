# Monthly subscriber reports

`scripts/subscriber-report.js` pulls the Buttondown list and writes a dated report here on
the 1st of each month, plus one row in `history.csv` and one line in `runs.log`.

It reports **segments, not just a total**. That is the whole point: a sponsor buys a
described audience. "1,400 dermatologists, 62% attending physicians" is a rate card;
"some subscribers" is not. Each report breaks the list down by role, by specialty, and by
the page people signed up on.

## One-time setup: the API key

The key is a password. It is deliberately **not** stored in this repo, and Claude will not
create or handle it — create it yourself:

1. Go to https://buttondown.com/settings/programming
2. Copy your **API key**
3. Save it so only you can read it — paste the key, then press **Ctrl-D**:

```bash
mkdir -p ~/.config/convene && chmod 700 ~/.config/convene && (umask 177; cat > ~/.config/convene/buttondown-token)
```

4. Check it worked (prints a length, not the key):

```bash
cat ~/.config/convene/buttondown-token | wc -c
```

5. Run the first report:

```bash
cd "/Users/ckeithw/projects/convene-md" && node scripts/subscriber-report.js
```

If Buttondown has renamed a field and a breakdown comes back empty, dump one raw record to
see the current shape:

```bash
node scripts/subscriber-report.js --raw
```

## Schedule

1st of each month at 08:40, via `~/Library/LaunchAgents/com.medconf.subscribers.plist`.
It runs after the weekly traffic job so the two never contend for the same git checkout.

```bash
launchctl list | grep medconf
tail -40 logs/subscribers.log
```

## Reading a report

- **Total vs confirmed.** If double opt-in is on, unconfirmed subscribers never receive
  anything. A large unconfirmed share usually means the confirmation email is not landing.
- **Subscribers with no role or specialty** signed up before those fields existed
  (10 Aug 2026). Exclude them when quoting segment counts to anyone.
- **The source column decides where to spend effort.** A page that converts is worth more
  internal links than one that merely gets traffic.
- **Gross arrivals, not net total.** `joined_since_prev` counts people who arrived since
  the previous report; the total can barely move while that number is healthy, because
  never-confirmed signups get dropped off the list afterwards. On 2026-12-10, 19 had joined
  since 1 November while the total rose by 7, with 12 of the earlier 25 gone against 11
  recorded as unactivated a month before. Judge acquisition on `joined_since_prev` and
  treat confirmation as a separate, fixable leak.
- **`joined_this_month` is near-useless on a scheduled run** and is kept only for
  continuity. The job fires on the 1st at 08:40, when "this month" is hours old, so it
  reports ~0 whatever happened. The 0 logged on 2026-11-01 was once read as a flatline when
  13 people had in fact joined that November. Read `joined_since_prev` with `window_days`.
- Growth is measured against the previous row in `history.csv` whose date is *before* the
  current run, so the series stays meaningful if a report is missed and a same-day re-run
  cannot compare the list against itself.

## When a run fails

`runs.log` records every attempt, successful or not, and is committed. Before it existed a
failed run wrote nothing to the repo and looked exactly like a quiet month — which is how
the failed 2026-12-01 run hid six weeks of real growth.

The wrapper now resolves `api.buttondown.com` before each attempt and retries six times
over about 66 minutes, because the observed failure was launchd firing at 08:40 on a
just-woken Mac whose Wi-Fi had not reconnected. If every attempt fails it writes a FAILED
line to `runs.log`, raises a desktop notification, and commits that record. A report whose
gap from the previous one is 38 days or more says so in its own text.
