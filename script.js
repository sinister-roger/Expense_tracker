const button_add = document.querySelector("#button_add");
const transcation_history_body = document.querySelector(
  ".transcation_history_body",
);
const userAmount = document.querySelector("#amount");
const expense = document.querySelector("#expense");
const transcation_history_footer = document.querySelector(
  ".transcation_history_footer",
);

//create Dynamic footer
const tableFooterRow = document.createElement("tr");

const tableFooterTotalText = document.createElement("td");
const tableFooterTotalValue = document.createElement("td");
const tableFooterEmpty = document.createElement("td");
tableFooterEmpty.classList.add("tableFooterEmpty");

//show dynamic footer
tableFooterTotalText.textContent = "TOTAL";
tableFooterTotalValue.textContent = "0";

//append table footer
tableFooterRow.appendChild(tableFooterTotalText);
tableFooterRow.appendChild(tableFooterTotalValue);
tableFooterRow.appendChild(tableFooterEmpty);
transcation_history_footer.appendChild(tableFooterRow);

function calculateTotal() {
  let total = 0;
  const amounts = transcation_history_body.querySelectorAll("tr");

  amounts.forEach((row) => {
    total += Number(row.children[1].textContent);
  });
  tableFooterTotalValue.textContent = total;

  let balance = income - total;
  balancePara.textContent = "BALANCE:" + " " + Number(balance);
}

//Eventlistener for add button: Transaction history
button_add.addEventListener("click", () => {
  //create dynamic table
  const table_row = document.createElement("tr");
  const table_category = document.createElement("td");
  const table_amount = document.createElement("td");
  const button_cancle = document.createElement("button");
  button_cancle.classList.add("button_cancle");

  const button_edit = document.createElement("button");
  button_edit.classList.add("button_edit");

  const button_save = document.createElement("button");
  button_save.classList.add("button_save");

  const button_cancleEdit = document.createElement("button");
  button_cancleEdit.classList.add("button_cancleEdit");

  let userInput;
  //show table content
  if (
    userAmount.value.trim() === "" ||
    Number.isNaN(Number(userAmount.value)) ||
    Number(userAmount.value) <= 0
  ) {
    return;
  }
  userInput = Number(userAmount.value);

  const originalCategory = expense.value;

  table_category.textContent = originalCategory;
  table_amount.textContent = userInput;
  userAmount.value = "";
  button_cancle.textContent = "Cancle";
  button_edit.textContent = "Edit";
  button_save.textContent = "Save";
  button_cancleEdit.textContent = "Cancel Edit";

  //append table body
  const table_operation = document.createElement("td");
  table_operation.classList.add("table_operation");

  table_operation.appendChild(button_cancle);
  table_operation.appendChild(button_edit);

  transcation_history_body.appendChild(table_row);
  table_row.appendChild(table_category);
  table_row.appendChild(table_amount);
  table_row.appendChild(table_operation);

  calculateTotal();
  //addEventlistener for cancle button
  button_cancle.addEventListener("click", () => {
    table_row.remove();
    calculateTotal();
  });

  const editExpense = document.createElement("select");
  editExpense.classList.add("editExpense");

  const option1 = document.createElement("option");
  option1.value = "education";
  option1.textContent = "Education";

  const option2 = document.createElement("option");
  option2.value = "food";
  option2.textContent = "Food";

  const option3 = document.createElement("option");
  option3.value = "electricity bill";
  option3.textContent = "Electricity bill";

  const option4 = document.createElement("option");
  option4.value = "water bill";
  option4.textContent = "Water bill";

  const editAmount = document.createElement("input");
  editAmount.classList.add("editAmount");

  editExpense.append(option1, option2, option3, option4);

  //addEventListener for edit button
  button_edit.addEventListener("click", () => {
    //Get existing values
    editExpense.value = table_category.textContent;
    editAmount.value = Number(table_amount.textContent);

    //replace existing text place with input element place
    table_category.replaceChildren(editExpense);
    table_amount.replaceChildren(editAmount);

    //show save button
    table_operation.appendChild(button_save);

    //show cancleedit button
    table_operation.appendChild(button_cancleEdit);
    button_edit.disabled = true;
  });
  //addEventlistener for save button
  button_save.addEventListener("click", () => {
    if (
      editAmount.value.trim() === "" ||
      Number.isNaN(Number(editAmount.value)) ||
      Number(editAmount.value) <= 0
    ) {
      return;
    }
    //update existing row
    table_category.textContent = editExpense.value;
    table_amount.textContent = editAmount.value;

    //remove save button
    button_save.remove();

    //remvoe canceledit button
    button_cancleEdit.remove();

    //reset editing state
    button_edit.disabled = false;

    //recalcualte total and balance;
    calculateTotal();
  });
  //addEventlistener for cancleEdit button
  button_cancleEdit.addEventListener("click", () => {
    //reset the origin input
    table_category.textContent = originalCategory;
    table_amount.textContent = Number(userInput);

    //remove cancleEdit button
    button_cancleEdit.remove();

    //remove save button
    button_save.remove();

    //reset editing state
    button_edit.disabled = false;

    //recalcualte total and balance;
    calculateTotal();
  });
});

//connect value for income
const incomePara = document.querySelector(".income_para");
const balancePara = document.querySelector(".balance_para");
const userIncome = document.querySelector("#income");
const button_add_income = document.querySelector(".button_add_income");

incomePara.textContent = "INCOME: 0";
balancePara.textContent = "BALANCE: 0";

let income = 0;
//addEventListener for add button: income
button_add_income.addEventListener("click", () => {
  if (
    userIncome.value.trim() === "" ||
    Number.isNaN(Number(userIncome.value)) ||
    Number(userIncome.value) < 0
  ) {
    return;
  }
  income = Number(userIncome.value);
  incomePara.textContent = "INCOME: " + income;
  calculateTotal();
});

//addEventlistern for cancle button: income
const button_cancle_income = document.querySelector(".button_cancle_income");
button_cancle_income.addEventListener("click", () => {
  userIncome.value = "";
  income = 0;
  incomePara.textContent = "INCOME: 0";
  calculateTotal();
});
