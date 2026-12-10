const button_add = document.querySelector("#button_add");
const transcation_history_body = document.querySelector(
  ".transcation_history_body",
);
const userAmount = document.querySelector("#amount");
const expense = document.querySelector("#expense");

//Eventlistener for add button: Transaction history
button_add.addEventListener("click", () => {
  //create dynamic table
  const table_row = document.createElement("tr");
  const table_category = document.createElement("td");
  const table_amount = document.createElement("td");

  //show table content
  if (
    userAmount.value.trim() === "" ||
    Number.isNaN(Number(userAmount.value))
  ) {
    return;
  }
  table_category.textContent = expense.value;
  table_amount.textContent = userAmount.value;
  userAmount.value = "";

  //append table
  transcation_history_body.appendChild(table_row);
  table_row.appendChild(table_category);
  table_row.appendChild(table_amount);
});

//Eventlistener for add button: balance
const incomePara = document.querySelector(".income_para");
const userIncome = document.querySelector("#income");
const button_add_income = document.querySelector(".button_add_income");

button_add_income.addEventListener("click", () => {
  if (
    userIncome.value.trim() === "" ||
    Number.isNaN(Number(userIncome.value.trim()))
  ) {
    return;
  }
  incomePara.textContent = userIncome.value;
});
