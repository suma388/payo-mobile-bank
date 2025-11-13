document
  .getElementById("add-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const amount = getInputValueById("amount-fild");
    const mainBalance = getInnerTextById("main-balance");
    const pin = getInputValueById("pin-fild");
    const number = document.getElementById("number-fild").value;
    if (isNaN(amount) || amount <= 0) {
      alert("Enter valid amount");
      return;
    }
    if (number.length === 11) {
      if (pin === 1234) {
        const sum = mainBalance + amount;
        setInnerText("main-balance", sum);
        const date = new Date();
        const historyContainer = document.getElementById(
          "transaction-container"
        );
        const bank = document.getElementById("bank").value;
        const div = document.createElement("div");
        div.classList.add("mt-3");
        div.innerHTML = `
        <h1>Cash in money form ${bank}</h1>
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
