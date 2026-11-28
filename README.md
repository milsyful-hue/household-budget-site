[![Best Household Budget Site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/milsyful-hue/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/milsyful-hue/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# HomeBudget — a household budget site

HomeBudget is a small, fast, fully offline household budget site for the
fictional Rivera family. It runs as plain static files under `app/` — no
build step, no framework, no network requests — on desktop and on a phone.

## What it does

- **Dashboard** (`#/`) — this month at a glance: income vs spending, savings
  rate, budget health, spending by category (donut chart), the last six
  months (bar chart), recent transactions and bills coming due.
- **Expenses** (`#/expenses`) — every expense for November 2026 with its
  category and date. Add a new expense, filter by category, delete one —
  totals update everywhere at once.
- **Budget** (`#/budget`) — a monthly budget for each category with a
  progress bar, remaining amount and an over-budget warning. Tap a budget
  figure to change it.
- **Goals** (`#/goals`) — savings goals (emergency fund, family vacation,
  new car, home renovation) with progress, target dates and the monthly
  amount still needed. Add a contribution and watch the bar move.
- **Bills** (`#/bills`) — a November calendar with every bill on its due
  date, plus a list you can mark paid. The "due this week" total updates
  as you tick bills off.

All figures are invented for the fictional Rivera household (monthly income
$6,400) and are kept consistent: every total on every page is computed from
the same expense list. Changes you make (new expenses, paid bills,
contributions, edited budgets) are kept in your browser's local storage.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Open http://localhost:8080 in a browser. The entry program `main.ts`
(Node 22, standard library only) copies `app/` and `screenshots/` to
`/output` and writes `/output/dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page shell and navigation
- `app/style.css` — all styling (system fonts, no webfonts)
- `app/data.js` — the household's figures: income, budgets, expenses, bills, goals
- `app/charts.js` — hand-written SVG donut and bar charts
- `app/views.js` — one render function per page
- `app/main.js` — routing, state and every control's behaviour
- `main.ts` — hands the site in (copies `app/` + `screenshots/`, writes the dossier)
- `screenshots/` — four real renders of the site (dashboard, expenses, budget, phone)

Built for the make.fun bounty
[best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).
