import { useState, useEffect } from "react";

export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem("transactions")) || []
  );
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Add a new transaction
  const addTransaction = (e) => {
    e.preventDefault();
    if (text.trim() === "" || amount.trim() === "") return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
    };

    setTransactions([newTransaction, ...transactions]);
    setText("");
    setAmount("");
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Calculate totals
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
    <div style={styles.container}>
      <h2 style={{ color: "#333" }}>💰 Expense Tracker</h2>
      <h3>
        Balance:{" "}
        <span style={{ color: balance >= 0 ? "green" : "red" }}>
          ₹{balance.toFixed(2)}
        </span>
      </h3>
      <div style={styles.summary}>
        <div>
          <h4>Income</h4>
          <p style={{ color: "green" }}>₹{income.toFixed(2)}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p style={{ color: "red" }}>₹{Math.abs(expense).toFixed(2)}</p>
        </div>
      </div>

      {/* Add transaction form */}
      <form onSubmit={addTransaction} style={styles.form}>
        <input
          type="text"
          placeholder="Enter description..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter amount (+income, -expense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Transaction</button>
      </form>

      {/* Transaction list */}
      <ul style={styles.list}>
        {transactions.map((t) => (
          <li key={t.id} style={styles.listItem}>
            {t.text}{" "}
            <span style={{ color: t.amount > 0 ? "green" : "red" }}>
              {t.amount > 0 ? "+" : ""}
              {t.amount}
            </span>
            <button onClick={() => deleteTransaction(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Inline styles
const styles = {
  container: {
    width: "400px",
    margin: "30px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    background: "#f9f9f9",
    textAlign: "center",
  },
  summary: {
    display: "flex",
    justifyContent: "space-around",
    margin: "20px 0",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    background: "#fff",
    margin: "8px 0",
    padding: "10px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};
