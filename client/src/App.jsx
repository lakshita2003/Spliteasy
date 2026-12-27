
import { useState, useEffect } from 'react';
import './App.css';
import API from './api';

function App() {
 const [members, setMembers] = useState([]);
const [memberName, setMemberName] = useState('');

const [description, setDescription] = useState('');
const [amount, setAmount] = useState('');
const [paidBy, setPaidBy] = useState('');

const [expenses, setExpenses] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect(() => {
  async function fetchData() {
    try {
      const peopleResponse = await API.get('/people');
      const expensesResponse = await API.get('/expenses');

      setMembers(peopleResponse.data);
      setExpenses(expensesResponse.data);
      setLoading(false);
    } catch (error) {
  console.error('Error loading data:', error);
  setError('Could not load data from the server. Please try again later.');
  setLoading(false);
}
  }

  fetchData();
}, []);
  const totalSpending = expenses.reduce(
  (total, expense) => total + expense.amount,
  0
);

const equalShare = members.length > 0
  ? totalSpending / members.length
  : 0;
 
const balances = members.map(member => {
  const paid = expenses
    .filter(expense => expense.paidBy?._id === member._id)
    .reduce((total, expense) => total + expense.amount, 0);

  return {
    name: member.name,
    paid: paid,
    balance: paid - equalShare
  };
});

const settlements = (() => {
  const creditors = balances
    .filter(person => person.balance > 0)
    .map(person => ({
      name: person.name,
      amount: Math.round(person.balance * 100)
    }));

  const debtors = balances
    .filter(person => person.balance < 0)
    .map(person => ({
      name: person.name,
      amount: Math.round(-person.balance * 100)
    }));

  const result = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const payment = Math.min(
      debtors[i].amount,
      creditors[j].amount
    );

    result.push({
      from: debtors[i].name,
      to: creditors[j].name,
      amount: payment / 100
    });

    debtors[i].amount -= payment;
    creditors[j].amount -= payment;

    if (debtors[i].amount === 0) i++;
    if (creditors[j].amount === 0) j++;
  }

  return result;
})();

  async function addMember() {
  const name = memberName.trim();

  if (name === '') {
    alert('Please enter a member name.');
    return;
  }

  if (members.length >= 6) {
    alert('A group can have a maximum of 6 members.');
    return;
  }

  if (members.some(member => member.name.toLowerCase() === name.toLowerCase())) {
    alert('This member is already added.');
    return;
  }

  try {
    const response = await API.post('/people', { name });

    setMembers([...members, response.data]);
    setMemberName('');
  } catch (error) {
    console.error('Error adding member:', error);
    alert(error.response?.data?.message || 'Could not add member.');
  }
}

  async function addExpense() {
  if (members.length < 2) {
    alert('Please add at least 2 group members first.');
    return;
  }

  if (
    description.trim() === '' ||
    amount === '' ||
    Number(amount) <= 0 ||
    !Number.isFinite(Number(amount))
  ) {
    alert('Please enter a valid description and amount.');
    return;
  }

  if (paidBy === '') {
    alert('Please select who paid.');
    return;
  }

  try {
    await API.post('/expenses', {
      description: description.trim(),
      amount: Number(amount),
      paidBy: paidBy
    });

    const response = await API.get('/expenses');
    setExpenses(response.data);

    setDescription('');
    setAmount('');
    setPaidBy('');
  } catch (error) {
    console.error('Error adding expense:', error);
    alert(error.response?.data?.message || 'Could not add expense.');
  }
}
  if (loading) {
  return <div className="app">Loading SplitEasy...</div>;
}
if (error) {
  return <div className="app">{error}</div>;
}
  return (
    <div className="app">
      <header>
        <h1>SplitEasy</h1>
        <p>Split expenses. Stay friends.</p>
      </header>

      <main>
        <section className="group-section">
          <h2>Create Your Group</h2>
          <p>Add 2 to 6 people to start splitting expenses.</p>

          <div>
            <input
              type="text"
              placeholder="Enter member name"
              value={memberName}
              onChange={(event) => setMemberName(event.target.value)}
            />

            <button onClick={addMember}>Add Member</button>
          </div>

          <h3>Group Members ({members.length}/6)</h3>

          <ul>
            {members.map((member) => (
  <li key={member._id}>{member.name}</li>
))}
          </ul>
        </section>

        <section className="expense-section">
          <h2>Add an Expense</h2>

          <input
            type="text"
            placeholder="Expense description (e.g. Dinner)"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <input
            type="number"
            placeholder="Amount (₹)"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />

          <select
            value={paidBy}
            onChange={(event) => setPaidBy(event.target.value)}
          >
            <option value="">Select who paid</option>
            {members.map((member) => (
            <option key={member._id} value={member._id}>
            {member.name}
          </option>
))}
          </select>

          <button onClick={addExpense}>Add Expense</button>
        </section>

        <section className="expense-list">
          <h2>Expense History</h2>

          {expenses.length === 0 ? (
            <p>No expenses added yet.</p>
          ) : (
            <ul>
              {expenses.map((expense) => (
  <li key={expense._id}>
    {expense.description} - ₹{expense.amount} paid by {expense.paidBy?.name}

    <button
      onClick={async () => {
        try {
          await API.delete(`/expenses/${expense._id}`);
          setExpenses(expenses.filter(item => item._id !== expense._id));
        } catch (error) {
          console.error('Error deleting expense:', error);
          alert('Could not delete expense.');
        }
      }}
    >
      Delete
    </button>
  </li>
))}
            </ul>
          )}
        </section>
        <section className="summary-section">
  <h2>Group Summary</h2>

  <h3>Total Spending: ₹{totalSpending}</h3>

  <h3>Equal Share: ₹{equalShare.toFixed(2)}</h3>
</section>
<section className="balance-section">
  <h2>Individual Balances</h2>

  {balances.map((person) => (
  <div key={person.name}>
      <h3>{person.name}</h3>
      <p>Paid: ₹{person.paid.toFixed(2)}</p>
      <p>
        Balance: {person.balance >= 0 ? '+' : '-'}₹
        {Math.abs(person.balance).toFixed(2)}
      </p>
      <p>
        {person.balance > 0
          ? 'Should receive money'
          : person.balance < 0
          ? 'Owes money'
          : 'Settled'}
      </p>
    </div>
  ))}
</section>
<section className="settlement-section">
  <h2>Settlement Summary</h2>

  {settlements.length === 0 ? (
    <p>Everyone is settled!</p>
  ) : (
    <ul>
      {settlements.map((item, index) => (
        <li key={index}>
          {item.from} pays {item.to} ₹{item.amount.toFixed(2)}
        </li>
      ))}
    </ul>
  )}
</section>
      </main>
    </div>
  );
}

export default App;
