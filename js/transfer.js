document
  .getElementById("send-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const number = document.getElementById("number").value;
    const amount = getInputValueById("input-amount");
    const pin = getInputValueById("input-pin");
    const mainBalance = getInnerTextById("main-balance");
    if (number.length === 11) {
      if (pin === 1234) {
        if (amount > 0 && amount <= mainBalance) {
          const sum = mainBalance - amount;
          setInnerText("main-balance", sum);
          const date = new Date();
          const historyContainer = document.getElementById(
            "transaction-container"
          );
          const div = document.createElement("div");
          div.classList.add("mt-3");
          div.innerHTML = `
        <h1>Transfer money form</h1>
        <p>${number} number</p>
        <h2>$ ${amount}</h2>
        <p>On ${date.toLocaleString()}</p>
        `;
          historyContainer.appendChild(div);
        } else {
          alert("Enter a valid amount");
        }
      } else {
        alert("Invalid pin");
      }
    } else {
      alert("Enter valid account number");
    }
  });
