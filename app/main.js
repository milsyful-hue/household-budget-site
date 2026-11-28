// HomeBudget main — routing, state and behaviour. The site is one page
// with five hash routes; every view is rendered from the state below, so a
// change made on one page (a new expense, a paid bill, a contribution)
// shows up on every other page at once.
//
// Changes are kept in localStorage under 'homebudget-v1', guarded so the
// site still works where storage is unavailable.

const STORE_KEY = 'homebudget-v1';

function loadStored() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function saveStored(patch) {
  try {
    const current = loadStored() || {};
    localStorage.setItem(STORE_KEY, JSON.stringify(Object.assign(current, patch)));
  } catch (err) {
    // Storage unavailable (private mode, hosted sandbox): the site works
    // for this visit and simply forgets the change afterwards.
  }
}

// State: the household's lists, cloned from DATA so the originals stay
// readable, plus the overrides this household has saved before.
const state = {
  expenses: DATA.expenses.map((e) => Object.assign({}, e)),
  bills: DATA.bills.map((b) => Object.assign({}, b)),
  goals: DATA.goals.map((g) => Object.assign({}, g)),
  filter: 'all',
};

(function applyStored() {
  const stored = loadStored();
  if (!stored) return;
  if (Array.isArray(stored.addedExpenses)) {
    state.expenses = state.expenses.concat(stored.addedExpenses);
  }
  if (Array.isArray(stored.deletedIds)) {
    state.expenses = state.expenses.filter((e) => stored.deletedIds.indexOf(e.id) === -1);
  }
  if (stored.budgets) {
    for (const category of DATA.categories) {
      if (typeof stored.budgets[category.id] === 'number') category.budget = stored.budgets[category.id];
    }
  }
  if (stored.billPaid) {
    for (const bill of state.bills) {
      if (typeof stored.billPaid[bill.id] === 'boolean') bill.paid = stored.billPaid[bill.id];
    }
  }
  if (stored.goalSaved) {
    for (const goal of state.goals) {
      if (typeof stored.goalSaved[goal.id] === 'number') goal.saved = stored.goalSaved[goal.id];
    }
  }
})();

const app = document.getElementById('app');

function route() {
  const hash = location.hash || '#/';
  if (hash.indexOf('#/expenses') === 0) return 'expenses';
  if (hash.indexOf('#/budget') === 0) return 'budget';
  if (hash.indexOf('#/goals') === 0) return 'goals';
  if (hash.indexOf('#/bills') === 0) return 'bills';
  return 'dashboard';
}

function render() {
  const page = route();
  if (page === 'expenses') app.innerHTML = renderExpenses(state);
  else if (page === 'budget') app.innerHTML = renderBudget(state);
  else if (page === 'goals') app.innerHTML = renderGoals(state);
  else if (page === 'bills') app.innerHTML = renderBills(state);
  else app.innerHTML = renderDashboard(state);

  const links = document.querySelectorAll('nav a');
  for (const link of links) {
    const href = link.getAttribute('href');
    const target = href === '#/' ? 'dashboard' : href.slice(2);
    link.classList.toggle('active', target === page);
    if (target === page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = 'HomeBudget — ' + page.charAt(0).toUpperCase() + page.slice(1);
  window.__ready = true;
}

// --- controls, wired once on #app with delegation so re-renders keep them.

app.addEventListener('click', (event) => {
  const filterBtn = event.target.closest('[data-filter]');
  if (filterBtn) {
    state.filter = filterBtn.getAttribute('data-filter');
    render();
    return;
  }
  const delBtn = event.target.closest('[data-del]');
  if (delBtn) {
    const id = delBtn.getAttribute('data-del');
    const removed = state.expenses.find((e) => e.id === id);
    state.expenses = state.expenses.filter((e) => e.id !== id);
    const stored = loadStored() || {};
    const deleted = stored.deletedIds || [];
    if (removed && removed.id.indexOf('u') !== 0) deleted.push(id);
    const added = (stored.addedExpenses || []).filter((e) => e.id !== id);
    saveStored({ deletedIds: deleted, addedExpenses: added });
    render();
    return;
  }
  const giveBtn = event.target.closest('[data-give]');
  if (giveBtn) {
    const goal = state.goals.find((g) => g.id === giveBtn.getAttribute('data-give'));
    if (!goal) return;
    const amount = Number(giveBtn.getAttribute('data-amount'));
    goal.saved = Math.min(goal.target, goal.saved + amount);
    const stored = loadStored() || {};
    const saved = stored.goalSaved || {};
    saved[goal.id] = goal.saved;
    saveStored({ goalSaved: saved });
    render();
    return;
  }
  const budgetBtn = event.target.closest('[data-budget]');
  if (budgetBtn) {
    const id = budgetBtn.getAttribute('data-budget');
    const category = DATA.categories.find((c) => c.id === id);
    if (!category || budgetBtn.querySelector('input')) return;
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.step = '10';
    input.value = String(category.budget);
    input.className = 'budget-input';
    input.setAttribute('aria-label', 'Monthly budget for ' + category.name);
    budgetBtn.textContent = '';
    budgetBtn.appendChild(input);
    input.focus();
    input.select();
    const commit = () => {
      const value = Math.max(0, Math.round(Number(input.value) || 0));
      category.budget = value;
      const stored = loadStored() || {};
      const budgets = stored.budgets || {};
      budgets[id] = value;
      saveStored({ budgets: budgets });
      render();
    };
    input.addEventListener('keydown', (key) => {
      if (key.key === 'Enter') commit();
      if (key.key === 'Escape') render();
    });
    input.addEventListener('blur', commit);
  }
});

app.addEventListener('change', (event) => {
  const billBox = event.target.closest('[data-bill]');
  if (!billBox) return;
  const bill = state.bills.find((b) => b.id === billBox.getAttribute('data-bill'));
  if (!bill) return;
  bill.paid = billBox.checked;
  const stored = loadStored() || {};
  const paid = stored.billPaid || {};
  paid[bill.id] = bill.paid;
  saveStored({ billPaid: paid });
  render();
});

app.addEventListener('submit', (event) => {
  if (event.target.id !== 'add-expense') return;
  event.preventDefault();
  const form = event.target;
  const desc = form.desc.value.trim();
  const amount = Math.round(Number(form.amount.value) * 100) / 100;
  const category = form.category.value;
  const day = Number(form.day.value);
  if (!desc || !(amount > 0) || !category || !(day >= 1 && day <= 30)) return;
  const expense = {
    id: 'u' + Date.now().toString(36),
    day: day,
    desc: desc,
    category: category,
    amount: amount,
  };
  state.expenses.push(expense);
  const stored = loadStored() || {};
  saveStored({ addedExpenses: (stored.addedExpenses || []).concat([expense]) });
  form.reset();
  render();
  const added = app.querySelector('[data-del="' + expense.id + '"]');
  if (added) added.closest('tr').classList.add('just-added');
});

window.addEventListener('hashchange', render);
render();
