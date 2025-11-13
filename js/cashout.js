document.getElementById("cashout-btn").addEventListener("click", function () {
  const number = document.getElementById("agent-number").value;
  const pin = document.getElementById("pin-fild").value;
  const amount = getInputValueById("withdraw-fild");
  const mainBalance = getInnerTextById("main-balance");

  if (number.length === 11 && pin === "1234") {
    if (amount <= mainBalance) {
      const sum = mainBalance - amount;
      setInnerText("main-balance", sum);
      const date = new Date();
      const historyContainer = document.getElementById("transaction-container");
      const div = document.createElement("div");
      div.classList.add("mt-3");
      div.innerHTML = `
        <h1>Cash out money form</h1>
        <p>${number} number</p>
        <h2>$ ${amount}</h2>
        <p>On ${date.toLocaleString()}</p>
        `;
      historyContainer.appendChild(div);
    } else {
      alert("somthing went worng");
      return;
    }
  } else {
    alert("Enter 11 digit number");
    return;
  }
});
