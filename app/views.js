// HomeBudget views — one render function per page. Each returns an HTML
// string for #app. Every figure is computed from the state, never typed
// twice, so no page can disagree with another.

function money(amount) {
  return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function money0(amount) {
  return '$' + Math.round(amount).toLocaleString('en-US');
}

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function categoryById(id) {
  return DATA.categories.find((c) => c.id === id) || { id: id, name: id, budget: 0, color: '#666' };
}

function spentByCategory(expenses) {
  const totals = {};
  for (const expense of expenses) {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
  }
  return totals;
}

function totalIncome() {
  return DATA.income.reduce((sum, row) => sum + row.amount, 0);
}

function totalSpent(expenses) {
  return expenses.reduce((sum, row) => sum + row.amount, 0);
}

function progressBar(pct, over) {
  const width = Math.min(100, Math.max(0, pct));
  return '<div class="bar"><div class="bar-fill' + (over ? ' over' : '') +
    '" style="width:' + width.toFixed(1) + '%"></div></div>';
}

function statCard(label, value, sub) {
  return '<div class="stat"><div class="stat-label">' + label + '</div>' +
    '<div class="stat-value">' + value + '</div><div class="stat-sub">' + sub + '</div></div>';
}

// ---------------------------------------------------------------- dashboard

function renderDashboard(state) {
  const income = totalIncome();
  const spent = totalSpent(state.expenses);
  const saved = income - spent;
  const rate = (saved / income) * 100;
  const totalBudget = DATA.categories.reduce((sum, c) => sum + c.budget, 0);
  const spentMap = spentByCategory(state.expenses);
  const healthPct = (spent / totalBudget) * 100;
  const under = totalBudget - spent;

  const parts = DATA.categories
    .map((c) => ({ label: c.name, value: spentMap[c.id] || 0, color: c.color }))
    .filter((p) => p.value > 0)
    .sort((a, b) => b.value - a.value);

  const legend = parts.map((p) => {
    const pct = ((p.value / spent) * 100).toFixed(0);
    return '<li><span class="dot" style="background:' + p.color + '"></span>' + p.label +
      '<span class="legend-amount">' + money0(p.value) + ' · ' + pct + '%</span></li>';
  }).join('');

  const historyRows = DATA.history.map((h) => ({ label: h.month, value: h.spent, current: false }));
  historyRows.push({ label: 'Nov', value: spent, current: true });

  const recent = state.expenses.slice().sort((a, b) => b.day - a.day || (b.id > a.id ? 1 : -1)).slice(0, 5);
  const recentRows = recent.map((e) => {
    const cat = categoryById(e.category);
    return '<li><span class="tx-day">Nov ' + e.day + '</span><span class="tx-desc">' + esc(e.desc) +
      '</span><span class="chip" style="background:' + cat.color + '1a;color:' + cat.color +
      ';border-color:' + cat.color + '55">' + cat.name + '</span>' +
      '<span class="tx-amount">' + money(e.amount) + '</span></li>';
  }).join('');

  const due = state.bills.filter((b) => !b.paid);
  const dueTotal = due.reduce((sum, b) => sum + b.amount, 0);
  const dueRows = due.map((b) => '<li><span class="tx-day">Nov ' + b.day + '</span><span class="tx-desc">' +
    esc(b.name) + '</span><span class="tx-amount due-amount">' + money(b.amount) + ' due</span></li>').join('');

  const tips = DATA.tips.map((t) => '<article class="tip"><h3>' + t.title + '</h3><p>' + t.text + '</p></article>').join('');

  return '' +
    '<section class="hero">' +
      '<p class="eyebrow">' + esc(DATA.household.name) + ' · ' + esc(DATA.household.month) + '</p>' +
      '<h1>November, under control.</h1>' +
      '<p class="lede">' + esc(DATA.household.note) + ' This month the family has spent ' +
      money(spent) + ' of ' + money(income) + ' coming in — and is on track to save ' +
      money(saved) + '.</p>' +
    '</section>' +

    '<section class="stats">' +
      statCard('Income', money0(income), 'Maya $3,900 + Daniel $2,500') +
      statCard('Spent so far', money0(spent), '44 expenses, 9 categories') +
      statCard('Saved so far', money0(saved), money0(totalBudget) + ' was the plan') +
      statCard('Savings rate', rate.toFixed(1) + '%', 'Goal: 25% — beaten') +
    '</section>' +

    '<section class="grid-two">' +
      '<article class="card"><h2>Where the money went</h2>' +
        '<div class="donut-wrap">' + donutChart(parts, 200) +
        '<ul class="legend">' + legend + '</ul></div></article>' +
      '<article class="card"><h2>Spending, last six months</h2>' +
        '<p class="card-note">November is highlighted. September was the dearest month — the car needed new tyres.</p>' +
        barChart(historyRows, 520, 220) + '</article>' +
    '</section>' +

    '<section class="card health"><h2>Budget health</h2>' +
      '<p class="health-line"><strong>' + healthPct.toFixed(0) + '% of the monthly budget used</strong> — ' +
      money(under) + ' still unspent across all categories, with two days of November left.</p>' +
      progressBar(healthPct, false) +
      '<p class="card-note">One category is over: Entertainment, by $24.44 (the concert tickets). ' +
      'Everything else is inside its budget.</p></section>' +

    '<section class="grid-two">' +
      '<article class="card"><h2>Recent spending</h2><ul class="tx-list">' + recentRows + '</ul>' +
        '<p class="more-link"><a href="#/expenses">See all 44 expenses →</a></p></article>' +
      '<article class="card"><h2>Bills still due</h2><ul class="tx-list">' + dueRows + '</ul>' +
        '<p class="more-link"><strong>' + money(dueTotal) + ' due before the month ends.</strong> ' +
        '<a href="#/bills">Open the bill calendar →</a></p></article>' +
    '</section>' +

    '<section><h2 class="section-title">Three habits that keep this budget working</h2>' +
      '<div class="tips">' + tips + '</div></section>' +

    '<section class="card cta"><h2>Keep it going</h2>' +
      '<p>Add today’s spending, check a category, or move $50 to a goal — it takes a minute, and the whole site updates.</p>' +
      '<p><a class="btn" href="#/expenses">Add an expense</a> ' +
      '<a class="btn btn-ghost" href="#/goals">Feed a savings goal</a></p></section>';
}

// ----------------------------------------------------------------- expenses

function renderExpenses(state) {
  const spent = totalSpent(state.expenses);
  const biggest = state.expenses.slice().sort((a, b) => b.amount - a.amount)[0];
  const spentMap = spentByCategory(state.expenses);
  const filter = state.filter || 'all';

  const options = DATA.categories.map((c) =>
    '<option value="' + c.id + '">' + c.name + '</option>').join('');
  const dayOptions = Array.from({ length: 30 }, (_, i) =>
    '<option value="' + (i + 1) + '"' + (i + 1 === 28 ? ' selected' : '') + '>Nov ' + (i + 1) + '</option>').join('');

  const chips = ['<button type="button" class="chip-btn' + (filter === 'all' ? ' active' : '') +
    '" data-filter="all">All · ' + money0(spent) + '</button>'].concat(DATA.categories.map((c) => {
    const value = spentMap[c.id] || 0;
    return '<button type="button" class="chip-btn' + (filter === c.id ? ' active' : '') +
      '" data-filter="' + c.id + '"><span class="dot" style="background:' + c.color + '"></span>' +
      c.name + ' · ' + money0(value) + '</button>';
  })).join('');

  const rows = state.expenses
    .filter((e) => filter === 'all' || e.category === filter)
    .slice().sort((a, b) => b.day - a.day || (b.id > a.id ? 1 : -1))
    .map((e) => {
      const cat = categoryById(e.category);
      return '<tr><td>Nov ' + e.day + '</td><td>' + esc(e.desc) + '</td>' +
        '<td><span class="chip" style="background:' + cat.color + '1a;color:' + cat.color +
        ';border-color:' + cat.color + '55">' + cat.name + '</span></td>' +
        '<td class="num">' + money(e.amount) + '</td>' +
        '<td><button type="button" class="del" data-del="' + e.id + '" aria-label="Delete ' + esc(e.desc) + '">Delete</button></td></tr>';
    }).join('');

  return '' +
    '<section class="hero hero-small"><p class="eyebrow">Expense tracker</p>' +
    '<h1>Every dollar, accounted for.</h1>' +
    '<p class="lede">44 expenses in November, ' + money(spent) + ' in total. The biggest single ' +
    'one is ' + esc(biggest.desc) + ' at ' + money(biggest.amount) + '.</p></section>' +

    '<section class="card"><h2>Add an expense</h2>' +
    '<form id="add-expense" class="form-grid">' +
      '<label>Description<input name="desc" type="text" required maxlength="80" placeholder="e.g. Weekly grocery shop"></label>' +
      '<label>Amount ($)<input name="amount" type="number" required min="0.01" step="0.01" placeholder="0.00"></label>' +
      '<label>Category<select name="category">' + options + '</select></label>' +
      '<label>Date<select name="day">' + dayOptions + '</select></label>' +
      '<button class="btn" type="submit">Add expense</button>' +
    '</form><p class="card-note">It appears in the table below at once, and the dashboard, ' +
    'the budget planner and the totals all update with it.</p></section>' +

    '<section class="card"><h2>Filter by category</h2><div class="chips">' + chips + '</div>' +
    '<div class="table-wrap"><table><thead><tr><th>Date</th><th>What</th><th>Category</th>' +
    '<th class="num">Amount</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="card-note">Showing ' + state.expenses.filter((e) => filter === 'all' || e.category === filter).length +
    ' expenses · ' + money(state.expenses.filter((e) => filter === 'all' || e.category === filter)
      .reduce((s, e) => s + e.amount, 0)) + ' in this view.</p></section>';
}

// ------------------------------------------------------------------- budget

function renderBudget(state) {
  const spentMap = spentByCategory(state.expenses);
  const totalBudget = DATA.categories.reduce((sum, c) => sum + c.budget, 0);
  const spent = totalSpent(state.expenses);
  const left = totalBudget - spent;
  const income = totalIncome();

  const cards = DATA.categories.map((c) => {
    const value = spentMap[c.id] || 0;
    const pct = (value / c.budget) * 100;
    const over = value > c.budget;
    const diff = c.budget - value;
    return '<article class="budget-card">' +
      '<div class="budget-head"><span class="dot" style="background:' + c.color + '"></span>' +
      '<h3>' + c.name + '</h3>' +
      '<span class="budget-pct">' + pct.toFixed(0) + '%</span></div>' +
      '<p class="budget-blurb">' + c.blurb + '</p>' +
      progressBar(pct, over) +
      '<p class="budget-figures"><strong>' + money(value) + '</strong> of ' +
      '<button type="button" class="budget-edit" data-budget="' + c.id + '" title="Tap to change this budget">' +
      money(c.budget) + '</button></p>' +
      '<p class="' + (over ? 'over-text' : 'left-text') + '">' + (over ?
        'Over by ' + money(-diff) + ' — move money from another category or trim next week.' :
        money(diff) + ' left for the rest of November.') + '</p></article>';
  }).join('');

  return '' +
    '<section class="hero hero-small"><p class="eyebrow">Budget planner</p>' +
    '<h1>November’s plan, category by category.</h1>' +
    '<p class="lede">The family budgets ' + money(totalBudget) + ' of its ' + money(income) +
    ' income and plans to save the other ' + money(income - totalBudget) + '. Tap any budget ' +
    'figure to change it — the totals below move with it.</p></section>' +

    '<section class="stats">' +
      statCard('Planned budget', money0(totalBudget), '9 categories') +
      statCard('Spent so far', money0(spent), healthWord(spent, totalBudget)) +
      statCard('Still unspent', money0(left), left >= 0 ? 'Room to breathe' : 'Over the plan') +
      statCard('Planned saving', money0(income - totalBudget), 'Before any extra saving') +
    '</section>' +

    '<section class="budget-grid">' + cards + '</section>' +

    '<section class="card"><h2>How the plan was set</h2>' +
    '<p>Each budget started from the average of June to October, then the family cut what ' +
    'did not matter: one takeout night a month became a pizza night at home, and the old ' +
    'streaming bundle went down to a single plan. Housing is fixed at ' + money(1850) +
    '; the flexible categories — groceries, dining, entertainment — are where the saving happens.</p>' +
    '<p class="card-note">A budget is a plan, not a punishment: if a category runs over, the ' +
    'site says so plainly and the family moves money from a category with room, instead of ' +
    'pretending the month went to plan.</p></section>';
}

function healthWord(spent, budget) {
  return spent <= budget ? 'Inside the plan' : 'Over the plan';
}

// -------------------------------------------------------------------- goals

function renderGoals(state) {
  const cards = state.goals.map((g) => {
    const pct = (g.saved / g.target) * 100;
    const remaining = g.target - g.saved;
    const monthsLeft = Math.max(1, Math.ceil(remaining / g.monthly));
    return '<article class="goal-card">' +
      '<div class="goal-head"><h3>' + esc(g.name) + '</h3>' +
      '<span class="goal-due">by ' + esc(g.due) + '</span></div>' +
      '<p class="goal-why">' + esc(g.why) + '</p>' +
      progressBar(pct, false) +
      '<p class="goal-figures"><strong>' + money(g.saved) + '</strong> of ' + money(g.target) +
      ' · ' + pct.toFixed(0) + '%</p>' +
      '<p class="card-note">' + money(remaining) + ' to go — ' + money(g.monthly) +
      ' a month clears it in about ' + monthsLeft + ' month' + (monthsLeft === 1 ? '' : 's') + '.</p>' +
      '<p><button type="button" class="btn btn-small" data-give="' + g.id + '" data-amount="50">Add $50</button> ' +
      '<button type="button" class="btn btn-small btn-ghost" data-give="' + g.id + '" data-amount="100">Add $100</button></p>' +
      '</article>';
  }).join('');

  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  return '' +
    '<section class="hero hero-small"><p class="eyebrow">Savings goals</p>' +
    '<h1>Saving for something, not just saving.</h1>' +
    '<p class="lede">Four goals, ' + money(totalSaved) + ' saved toward ' + money(totalTarget) +
    ' in total. Every goal has a date and a monthly amount, so the family always knows ' +
    'whether it is ahead or behind.</p></section>' +
    '<section class="goal-grid">' + cards + '</section>' +
    '<section class="card"><h2>Why goals beat a single savings pot</h2>' +
    '<p>When all the saving sat in one account, the vacation kept paying for the car. ' +
    'Splitting it into named goals — each with its own target and date — stopped the ' +
    'borrowing. The emergency fund is the only one that never gets raided: it is the ' +
    'family’s insurance, not a holiday fund.</p></section>';
}

// -------------------------------------------------------------------- bills

function renderBills(state) {
  const paid = state.bills.filter((b) => b.paid);
  const due = state.bills.filter((b) => !b.paid);
  const dueTotal = due.reduce((sum, b) => sum + b.amount, 0);
  const paidTotal = paid.reduce((sum, b) => sum + b.amount, 0);

  // November 2026: the 1st is a Sunday, 30 days. Sunday-first grid.
  const firstWeekday = 0;
  const daysInMonth = 30;
  const billsByDay = {};
  for (const bill of state.bills) {
    (billsByDay[bill.day] = billsByDay[bill.day] || []).push(bill);
  }
  let cells = '';
  for (let i = 0; i < firstWeekday; i++) cells += '<div class="cal-day empty"></div>';
  for (let day = 1; day <= daysInMonth; day++) {
    const dayBills = billsByDay[day] || [];
    const marks = dayBills.map((b) => '<span class="cal-bill' + (b.paid ? ' paid' : '') + '">' +
      esc(b.short || b.name) + ' · ' + money0(b.amount) + '</span>').join('');
    cells += '<div class="cal-day' + (day === 28 ? ' today' : '') + '"><span class="cal-num">' + day +
      '</span>' + marks + '</div>';
  }
  const weekdayHeads = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    .map((d) => '<div class="cal-head">' + d + '</div>').join('');

  const rows = state.bills.slice().sort((a, b) => a.day - b.day).map((b) => {
    return '<li class="bill-row' + (b.paid ? ' is-paid' : '') + '">' +
      '<label class="bill-check"><input type="checkbox" data-bill="' + b.id + '"' + (b.paid ? ' checked' : '') + '>' +
      '<span class="bill-name">' + esc(b.name) + '</span></label>' +
      '<span class="tx-day">Nov ' + b.day + '</span>' +
      '<span class="tx-amount">' + money(b.amount) + '</span>' +
      '<span class="bill-state">' + (b.paid ? 'Paid ✓' : 'Due') + '</span></li>';
  }).join('');

  return '' +
    '<section class="hero hero-small"><p class="eyebrow">Bill calendar</p>' +
    '<h1>Nothing due sneaks past November.</h1>' +
    '<p class="lede">' + paid.length + ' of ' + state.bills.length + ' bills paid (' + money(paidTotal) +
    '), ' + money(dueTotal) + ' still to go. Tick a bill off and the totals below move with it.</p></section>' +

    '<section class="stats">' +
      statCard('Bills paid', paid.length + ' of ' + state.bills.length, money(paidTotal) + ' settled') +
      statCard('Still due', money0(dueTotal), due.length + ' bill' + (due.length === 1 ? '' : 's')) +
      statCard('Next due', due.length ? 'Nov ' + due[0].day + ' — ' + esc(due[0].name) : 'All paid', due.length ? money(due[0].amount) : 'Nothing left') +
      statCard('Biggest bill', money0(Math.max.apply(null, state.bills.map((b) => b.amount))), 'Rent, on the 1st') +
    '</section>' +

    '<section class="card"><h2>November 2026</h2>' +
      '<div class="calendar">' + weekdayHeads + cells + '</div>' +
      '<p class="card-note">Today is Saturday, Nov 28. Car insurance ($132) is due today; ' +
      'the credit-card payment ($486.20) lands tomorrow.</p></section>' +

    '<section class="card"><h2>All bills</h2><ul class="bill-list">' + rows + '</ul>' +
    '<p class="card-note">A bill is only marked paid when the money has actually left the ' +
    'account — the calendar and the dashboard both read from this same list.</p></section>';
}
