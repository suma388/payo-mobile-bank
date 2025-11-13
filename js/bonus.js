document
  .getElementById("bonus-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const copun = getInputValueById("kopun-input");
    const mainBalance = getInnerTextById("main-balance");
    if (copun) {
      const sum = mainBalance + 100;
      setInnerText("main-balance", sum);
      const date = new Date();

      const historyContainer = document.getElementById("transaction-container");
      const div = document.createElement("div");
      div.classList.add("mt-3");
      div.innerHTML = `
        <h1>You got bonus</h1>
        <h2>$ 100 money</h2>
        <p>On ${date.toLocaleString()}</p>
        `;
      historyContainer.appendChild(div);
      document.getElementById("bonus-btn").disabled = true;
    } else {
      alert("Enter cupon number");
    }
  });
