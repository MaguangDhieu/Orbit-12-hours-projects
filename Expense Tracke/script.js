const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expenses-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const typeEl = document.getElementById("type");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEl.addEventListener("submit", addTransaction);

function addTransaction(event) {
    event.preventDefault();

    const description = descriptionEl.value.trim();
    const inputAmount = parseFloat(amountEl.value);
    const amount = typeEl.value === "expense"
        ? -Math.abs(inputAmount)
        : Math.abs(inputAmount);
    let id = Date.now();
    while (transactions.some((transaction) => transaction.id === id)) {
        id += 1;
    }

    transactions.push({
        id,
        description,
        amount
    });

    saveTransactions();
    updateTransactionList();
    updateSummary();
    transactionFormEl.reset();
}

function updateTransactionList() {
    transactionListEl.innerHTML = "";

    [...transactions].reverse().forEach((transaction) => {
        transactionListEl.appendChild(createTransactionElement(transaction));
    });
}

function createTransactionElement(transaction) {
    const li = document.createElement("li");
    li.classList.add("transaction", transaction.amount > 0 ? "income" : "expense");

    const description = document.createElement("span");
    description.textContent = transaction.description;

    const details = document.createElement("span");
    details.textContent = `$${Math.abs(transaction.amount).toFixed(2)} `;

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.type = "button";
    deleteButton.textContent = "x";
    deleteButton.setAttribute("aria-label", `Delete ${transaction.description}`);
    deleteButton.addEventListener("click", () => removeTransaction(transaction.id));

    details.appendChild(deleteButton);
    li.append(description, details);

    return li;
}

function removeTransaction(id) {
    transactions = transactions.filter((transaction) => transaction.id !== id);
    saveTransactions();
    updateTransactionList();
    updateSummary();
}

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateSummary() {
    const balance = transactions.reduce((total, transaction) => total + transaction.amount, 0);
    const income = transactions
        .filter((transaction) => transaction.amount > 0)
        .reduce((total, transaction) => total + transaction.amount, 0);
    const expenses = transactions
        .filter((transaction) => transaction.amount < 0)
        .reduce((total, transaction) => total + transaction.amount, 0);

    balanceEl.textContent = formartCurrency(balance);
    incomeAmountEl.textContent = formartCurrency(income);
    expenseAmountEl.textContent = formartCurrency(expenses);

}

function formartCurrency(number){
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(number)
}

updateTransactionList();
updateSummary();
