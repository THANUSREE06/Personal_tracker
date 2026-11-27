const form = document.getElementById('expense-form');
const list = document.getElementById('expense-list');
const totalEl = document.getElementById('total');
const monthlyEl = document.getElementById('monthly');
const dateInput = document.getElementById('date');

dateInput.value = new Date().toISOString().slice(0, 10);
let expenses = [];

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const expense = {
    title: document.getElementById('title').value.trim(),
    amount: Number(document.getElementById('amount').value),
    category: document.getElementById('category').value,
    date: dateInput.value
  };
  if (!expense.title || expense.amount <= 0 || !expense.date) return;
  expenses.push(expense);
  form.reset();
  dateInput.value = new Date().toISOString().slice(0, 10);
  renderExpenses();
});

function renderExpenses() {
  list.innerHTML = '';
  if (expenses.length === 0) {
    list.innerHTML = '<li class="empty">No expenses added yet.</li>';
  } else {
    expenses.forEach((expense) => {
      const item = document.createElement('li');
      item.textContent = `${expense.date} — ${expense.title} (${expense.category}): ₹${expense.amount.toFixed(2)}`;
      list.appendChild(item);
    });
  }
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const now = new Date();
  const monthly = expenses
    .filter(e => e.date.slice(0, 7) === now.toISOString().slice(0, 7))
    .reduce((sum, expense) => sum + expense.amount, 0);
  totalEl.textContent = `₹${total.toFixed(2)}`;
  monthlyEl.textContent = `₹${monthly.toFixed(2)}`;
}
