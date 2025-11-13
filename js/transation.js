document
  .getElementById("transation-box")
  .addEventListener("click", function () {
    getHide("transaction", "block");
    getHide("add-money-box", "none");
    getHide("cash-out-box", "none");
    getHide("Transfer", "none");
    getHide("bonus-form", "none");
    getHide("pay-bill-form", "none");
  });
