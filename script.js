let balance = 0;

function addExpense() {
  let desc = document.getElementById("desc").value;
  let amount = document.getElementById("amount").value;

  if (desc === "" || amount === "") {
    alert("Please enter description and amount");
    return;
  }

  amount = Number(amount);
  balance = balance + amount;

  document.getElementById("balance").innerText =
    "Balance: ₹" + balance;

  let li = document.createElement("li");
  li.innerText = desc + " : ₹" + amount;
  document.getElementById("list").appendChild(li);

  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";
}
