document
  .getElementById("bill-pay-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const amount = getInputValueById("pay-amount");
    const mainBalance = getInnerTextById("main-balance");
    const pin = getInputValueById("pay-pin");
    const number = document.getElementById("number-pay").value;
    if (amount > 0 && amount < mainBalance) {
      console.log("ok");
    } else {
      alert("Enter valid amount");
      return;
    }
    if (number.length === 11) {
      if (pin === 1234) {
        const sum = mainBalance - amount;
        setInnerText("main-balance", sum);
        const date = new Date();
        const historyContainer = document.getElementById(
          "transaction-container"
        );
        const bank = document.getElementById("select-bank").value;
        const div = document.createElement("div");
        div.classList.add("mt-3");
        div.innerHTML = `
        <h1>Send money form ${bank}</h1>
        <h2>$ ${amount}</h2>
        <p>Form ${number} number</p>
        <p>On ${date.toLocaleString()}</p>
        `;
        historyContainer.appendChild(div);
      } else {
        alert("Invalid pin");
      }
    } else {
      alert("Enter valid mobile number");
    }
  });
