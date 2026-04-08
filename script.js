let balance = 50000; // initial balance
let clicks = 0;

// Rage Click Detector
document.addEventListener("click", function () {
  clicks++;

  if (clicks >= 5) {
    document.getElementById("message").innerText =
      "⚠️ You seem frustrated! Please check your actions.";
  }
});

// Send Money Function
function sendMoney() {
  let amount = parseInt(document.getElementById("amount").value);
  let receiver = document.getElementById("receiver").value;

  if (isNaN(amount) || receiver === "") {
    document.getElementById("message").innerText =
      "❗ Please fill all fields with valid data!";
    return;
  }

  if (amount > balance) {
    document.getElementById("message").innerText =
      "❌ Insufficient balance!";
    return;
  }

  balance -= amount;
  document.getElementById("balance").innerText = "Balance: Rs. " + balance;
  document.getElementById("message").innerText =
    "✅ Money sent to " + receiver + " (Rs. " + amount + ")";

  addHistory(`Sent Rs. ${amount} to ${receiver}`);
  clicks = 0;
}

// Cancel Function
function cancelTransaction() {
  document.getElementById("message").innerText = "❌ Transaction Cancelled";
  addHistory("Transaction Cancelled");
  clicks = 0;
}

// Add transaction to history
function addHistory(entry) {
  let li = document.createElement("li");
  li.textContent = entry;
  document.getElementById("historyList").prepend(li);
}