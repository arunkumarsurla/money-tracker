import React, {useState} from "react";
import {v4 as uuidv4} from "uuid";
import "./App.css";

/* ---------------- MONEY DETAILS COMPONENT ---------------- */
const MoneyDetails = ({balanceAmount, incomeAmount, expensesAmount}) => {
  return (
    <div className="money-details-container">
      <div className="balance-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
          alt="balance"
          className="details-img"
        />
        <div>
          <p className="details-text">Your Balance</p>
          <p className="details-money" data-testid="balanceAmount">
            Rs {balanceAmount}
          </p>
        </div>
      </div>

      <div className="income-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
          alt="income"
          className="details-img"
        />
        <div>
          <p className="details-text">Your Income</p>
          <p className="details-money" data-testid="incomeAmount">
            Rs {incomeAmount}
          </p>
        </div>
      </div>

      <div className="expenses-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
          alt="expenses"
          className="details-img"
        />
        <div>
          <p className="details-text">Your Expenses</p>
          <p className="details-money" data-testid="expensesAmount">
            Rs {expensesAmount}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ---------------- TRANSACTION ITEM COMPONENT ---------------- */
const TransactionItem = ({transactionDetails, deleteTransaction}) => {
  const {id, title, amount, type} = transactionDetails;

  return (
    <li className="table-row">
      <p className="transaction-text">{title}</p>
      <p className="transaction-text">Rs {amount}</p>
      <p className="transaction-text">{type}</p>

      <div className="delete-container">
        <button
          type="button"
          data-testid="delete"
          onClick={() => deleteTransaction(id)}
          className="delete-button"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
            alt="delete"
            className="delete-img"
          />
        </button>
      </div>
    </li>
  );
};

/* ---------------- OPTIONS ---------------- */
const transactionTypeOptions = [
  {optionId: "INCOME", displayText: "Income"},
  {optionId: "EXPENSES", displayText: "Expenses"},
];

/* ---------------- MAIN APP (MONEY MANAGER) ---------------- */
const App = () => {
  const [transactionsList, setTransactionsList] = useState([]);
  const [titleInput, setTitleInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [optionId, setOptionId] = useState("INCOME");

  /* ------ Delete transaction ------ */
  const deleteTransaction = (id) => {
    setTransactionsList((prev) => prev.filter((t) => t.id !== id));
  };

  /* ------ Add transaction ------ */
  const onAddTransaction = (event) => {
    event.preventDefault();

    const typeObj = transactionTypeOptions.find(
      (each) => each.optionId === optionId
    );

    const newTransaction = {
      id: uuidv4(),
      title: titleInput,
      amount: parseInt(amountInput),
      type: typeObj.displayText,
    };

    setTransactionsList((prev) => [...prev, newTransaction]);
    setTitleInput("");
    setAmountInput("");
    setOptionId("INCOME");
  };

  /* ------ Calculations ------ */
  const incomeAmount = transactionsList
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expensesAmount = transactionsList
    .filter((t) => t.type === "Expenses")
    .reduce((sum, t) => sum + t.amount, 0);

  const balanceAmount = incomeAmount - expensesAmount;

  return (
    <div className="app-container">
      <div className="responsive-container">
        <div className="header-container">
          <h1 className="heading">Hi, Richard</h1>
          <p className="header-content">
            Welcome back to your
            <span className="money-manager-text"> Money Manager</span>
          </p>
        </div>

        {/* Money Summary */}
        <MoneyDetails
          balanceAmount={balanceAmount}
          incomeAmount={incomeAmount}
          expensesAmount={expensesAmount}
        />

        {/* Transaction Form + History */}
        <div className="transaction-details">
          <form className="transaction-form" onSubmit={onAddTransaction}>
            <h1 className="transaction-header">Add Transaction</h1>

            <label className="input-label" htmlFor="title">
              TITLE
            </label>
            <input
              id="title"
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              className="input"
              placeholder="TITLE"
            />

            <label className="input-label" htmlFor="amount">
              AMOUNT
            </label>
            <input
              id="amount"
              type="text"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="input"
              placeholder="AMOUNT"
            />

            <label className="input-label" htmlFor="select">
              TYPE
            </label>
            <select
              id="select"
              className="input"
              value={optionId}
              onChange={(e) => setOptionId(e.target.value)}
            >
              {transactionTypeOptions.map((each) => (
                <option key={each.optionId} value={each.optionId}>
                  {each.displayText}
                </option>
              ))}
            </select>

            <button type="submit" className="button">
              Add
            </button>
          </form>

          {/* Transaction History */}
          <div className="history-transactions">
            <h1 className="transaction-header">History</h1>

            <div className="transactions-table-container">
              <ul className="transactions-table">
                <li className="table-header">
                  <p className="table-header-cell">Title</p>
                  <p className="table-header-cell">Amount</p>
                  <p className="table-header-cell">Type</p>
                </li>

                {transactionsList.map((transaction) => (
                  <TransactionItem
                    key={transaction.id}
                    transactionDetails={transaction}
                    deleteTransaction={deleteTransaction}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
