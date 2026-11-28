// HomeBudget data — the fictional Rivera household, November 2026.
// Every figure on the site is invented for this household and is computed
// from these lists, so the dashboard, the tracker, the planner and the
// bills page always agree with each other.

const DATA = {
  household: {
    name: 'The Rivera Family',
    members: 'Maya & Daniel, with Sofia (9) and Leo (6)',
    month: 'November 2026',
    monthShort: 'Nov 2026',
    note: 'One salary each, one shared account, one goal: end every month with money left over.',
  },

  income: [
    { source: 'Maya — salary (school administrator)', amount: 3900 },
    { source: 'Daniel — salary (delivery driver)', amount: 2500 },
  ],

  categories: [
    { id: 'housing', name: 'Housing', budget: 1850, color: '#2f6f4f', blurb: 'Rent, insurance and keeping the house running.' },
    { id: 'groceries', name: 'Groceries', budget: 720, color: '#d97706', blurb: 'Weekly shop and top-ups for a family of four.' },
    { id: 'utilities', name: 'Utilities', budget: 380, color: '#2563eb', blurb: 'Electric, water, gas, internet and phones.' },
    { id: 'transport', name: 'Transport', budget: 520, color: '#7c3aed', blurb: 'Fuel, bus passes, parking and the car.' },
    { id: 'dining', name: 'Dining Out', budget: 280, color: '#dc2626', blurb: 'Pizza nights, restaurants and takeout.' },
    { id: 'entertainment', name: 'Entertainment', budget: 180, color: '#db2777', blurb: 'Streaming, movies and nights out.' },
    { id: 'health', name: 'Health', budget: 240, color: '#059669', blurb: 'Pharmacy, dentist and the gym.' },
    { id: 'kids', name: 'Kids & School', budget: 350, color: '#0891b2', blurb: 'School lunches, books, sport and trips.' },
    { id: 'personal', name: 'Personal', budget: 200, color: '#65a30d', blurb: 'Haircuts, clothes, gifts and coffee.' },
  ],

  // One expense per line: date is a November 2026 day, amount in dollars.
  expenses: [
    { id: 'e01', day: 1, desc: 'Monthly rent', category: 'housing', amount: 1650.00 },
    { id: 'e02', day: 1, desc: 'Gym membership — family plan', category: 'health', amount: 45.00 },
    { id: 'e03', day: 1, desc: 'Bus passes — Maya & Daniel', category: 'transport', amount: 96.00 },
    { id: 'e04', day: 2, desc: 'Weekly grocery shop — Market Street', category: 'groceries', amount: 148.40 },
    { id: 'e05', day: 2, desc: 'Streaming — movies & shows', category: 'entertainment', amount: 15.99 },
    { id: 'e06', day: 2, desc: 'Coffee & snacks', category: 'personal', amount: 24.60 },
    { id: 'e07', day: 3, desc: 'Internet — fibre 200 Mbps', category: 'utilities', amount: 79.00 },
    { id: 'e08', day: 3, desc: 'School lunches — Sofia & Leo', category: 'kids', amount: 62.00 },
    { id: 'e09', day: 4, desc: 'Fuel — Daniel’s car', category: 'transport', amount: 52.00 },
    { id: 'e10', day: 5, desc: 'Home insurance — monthly', category: 'housing', amount: 120.00 },
    { id: 'e11', day: 5, desc: 'Pharmacy — Leo’s allergy medicine', category: 'health', amount: 28.40 },
    { id: 'e12', day: 6, desc: 'Electric bill', category: 'utilities', amount: 118.60 },
    { id: 'e13', day: 6, desc: 'Pizza night — Friday treat', category: 'dining', amount: 42.50 },
    { id: 'e14', day: 7, desc: 'Weekly grocery shop — Market Street', category: 'groceries', amount: 132.75 },
    { id: 'e15', day: 7, desc: 'Soccer fees — Sofia, winter term', category: 'kids', amount: 95.00 },
    { id: 'e16', day: 8, desc: 'Movie night — cinema, family of four', category: 'entertainment', amount: 38.50 },
    { id: 'e17', day: 9, desc: 'Grocery top-up — bread, milk, fruit', category: 'groceries', amount: 64.20 },
    { id: 'e18', day: 9, desc: 'Haircut — Daniel', category: 'personal', amount: 35.00 },
    { id: 'e19', day: 10, desc: 'Water bill', category: 'utilities', amount: 46.30 },
    { id: 'e20', day: 10, desc: 'School books — Sofia', category: 'kids', amount: 44.50 },
    { id: 'e21', day: 11, desc: 'Fuel — Maya’s car', category: 'transport', amount: 48.50 },
    { id: 'e22', day: 12, desc: 'Gas bill', category: 'utilities', amount: 58.40 },
    { id: 'e23', day: 12, desc: 'Dentist check-up — Leo', category: 'health', amount: 85.00 },
    { id: 'e24', day: 13, desc: 'Family restaurant — Maya’s birthday', category: 'dining', amount: 68.00 },
    { id: 'e25', day: 14, desc: 'Weekly grocery shop — Market Street', category: 'groceries', amount: 155.60 },
    { id: 'e26', day: 14, desc: 'Replacement light fixtures', category: 'housing', amount: 42.00 },
    { id: 'e27', day: 14, desc: 'Winter clothes — Sofia & Leo', category: 'personal', amount: 68.90 },
    { id: 'e28', day: 15, desc: 'Mobile plan — family, 4 lines', category: 'utilities', amount: 64.00 },
    { id: 'e29', day: 15, desc: 'Lunch out — Daniel & Maya', category: 'dining', amount: 18.75 },
    { id: 'e30', day: 16, desc: 'Grocery top-up — vegetables & eggs', category: 'groceries', amount: 48.30 },
    { id: 'e31', day: 16, desc: 'Board game — family game night', category: 'entertainment', amount: 29.95 },
    { id: 'e32', day: 17, desc: 'Art supplies — Leo’s class', category: 'kids', amount: 31.75 },
    { id: 'e33', day: 18, desc: 'Fuel — Daniel’s car', category: 'transport', amount: 55.75 },
    { id: 'e34', day: 19, desc: 'Vitamins & first-aid kit', category: 'health', amount: 19.95 },
    { id: 'e35', day: 20, desc: 'Car service — oil & brakes', category: 'transport', amount: 180.00 },
    { id: 'e36', day: 20, desc: 'Takeout — busy Friday', category: 'dining', amount: 54.20 },
    { id: 'e37', day: 21, desc: 'Weekly grocery shop — Market Street', category: 'groceries', amount: 124.90 },
    { id: 'e38', day: 21, desc: 'Concert tickets — local band', category: 'entertainment', amount: 120.00 },
    { id: 'e39', day: 22, desc: 'Parking — city centre', category: 'transport', amount: 24.00 },
    { id: 'e40', day: 23, desc: 'Birthday gift — Grandma', category: 'personal', amount: 52.00 },
    { id: 'e41', day: 24, desc: 'School field trip — Sofia', category: 'kids', amount: 38.00 },
    { id: 'e42', day: 25, desc: 'Fuel — Maya’s car', category: 'transport', amount: 46.20 },
    { id: 'e43', day: 26, desc: 'Café — coffee with friends', category: 'dining', amount: 36.40 },
    { id: 'e44', day: 27, desc: 'Grocery top-up — Thanksgiving extras', category: 'groceries', amount: 24.20 },
  ],

  // Spending for the five months before November, for the history chart.
  history: [
    { month: 'Jun', spent: 4180 },
    { month: 'Jul', spent: 4520 },
    { month: 'Aug', spent: 4390 },
    { month: 'Sep', spent: 4610 },
    { month: 'Oct', spent: 4295 },
  ],

  bills: [
    { id: 'b01', name: 'Rent', short: 'Rent', amount: 1650.00, day: 1, paid: true },
    { id: 'b02', name: 'Gym — family plan', short: 'Gym', amount: 45.00, day: 1, paid: true },
    { id: 'b03', name: 'Streaming', short: 'Streaming', amount: 15.99, day: 2, paid: true },
    { id: 'b04', name: 'Internet — fibre', short: 'Internet', amount: 79.00, day: 3, paid: true },
    { id: 'b05', name: 'Home insurance', short: 'Insurance', amount: 120.00, day: 5, paid: true },
    { id: 'b06', name: 'Electric', short: 'Electric', amount: 118.60, day: 6, paid: true },
    { id: 'b07', name: 'Water', short: 'Water', amount: 46.30, day: 10, paid: true },
    { id: 'b08', name: 'Gas', short: 'Gas', amount: 58.40, day: 12, paid: true },
    { id: 'b09', name: 'Mobile plan — 4 lines', short: 'Mobile', amount: 64.00, day: 15, paid: true },
    { id: 'b10', name: 'Car insurance', short: 'Car ins.', amount: 132.00, day: 28, paid: false },
    { id: 'b11', name: 'Credit card — October balance', short: 'Credit card', amount: 486.20, day: 29, paid: false },
  ],

  goals: [
    { id: 'g1', name: 'Emergency fund', why: 'Three months of bills, so a broken car never becomes a crisis.', target: 8000, saved: 5200, monthly: 350, due: 'Jun 2027' },
    { id: 'g2', name: 'Family vacation', why: 'A week by the sea next summer — Sofia and Leo have already picked the beach.', target: 2400, saved: 1150, monthly: 180, due: 'Jul 2027' },
    { id: 'g3', name: 'New car', why: 'Daniel’s car is twelve years old. A newer one means fewer repair bills.', target: 12000, saved: 3600, monthly: 420, due: 'Dec 2027' },
    { id: 'g4', name: 'Home renovation', why: 'A proper desk for Maya’s study corner and a fresh coat of paint.', target: 5000, saved: 900, monthly: 300, due: 'Mar 2027' },
  ],

  tips: [
    { title: 'Pay yourself first', text: 'Move $350 to the emergency fund on payday, before any spending. What you never see, you never miss.' },
    { title: 'One grocery rule', text: 'Shop with a list and a $150 cap. The Riveras cut $60 a month the week they started writing the list on Sunday.' },
    { title: 'The 48-hour rule', text: 'Anything over $50 that is not a bill waits 48 hours. Most of it never gets bought — and nobody misses it.' },
  ],
};
