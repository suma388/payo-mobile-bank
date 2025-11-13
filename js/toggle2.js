document.getElementById("cash-out-box").style.display = "none";
document.getElementById("Transfer").style.display = "none";
document.getElementById("bonus-form").style.display = "none";
document.getElementById("pay-bill-form").style.display = "none";
document.getElementById("transaction").style.display = "none";
document.getElementById("bonus-form").style.display = "none";
document.getElementById("pay-bill-form").style.display = "none";

document.getElementById("add-money").addEventListener("click", function () {
  getHide("add-money-box", "block");
  getHide("cash-out-box", "none");
  getHide("transaction", "none");
  getHide("Transfer", "none");
  getHide("bonus-form", "none");
  getHide("pay-bill-form", "none");
});
document.getElementById("cash-out").addEventListener("click", function () {
  getHide("cash-out-box", "block");
  getHide("add-money-box", "none");
  getHide("transaction", "none");
  getHide("Transfer", "none");
  getHide("bonus-form", "none");
  getHide("pay-bill-form", "none");
});
document.getElementById("transfer").addEventListener("click", function () {
  getHide("Transfer", "block");
  getHide("cash-out-box", "none");
  getHide("add-money-box", "none");
  getHide("transaction", "none");
  getHide("bonus-form", "none");
  getHide("pay-bill-form", "none");
});
document.getElementById("bonus-box").addEventListener("click", function () {
  getHide("bonus-form", "block");
  getHide("cash-out-box", "none");
  getHide("add-money-box", "none");
  getHide("transaction", "none");
  getHide("Transfer", "none");
  getHide("pay-bill-form", "none");
});
document.getElementById("pay-bill-box").addEventListener("click", function () {
  getHide("bonus-form", "none");
  getHide("cash-out-box", "none");
  getHide("add-money-box", "none");
  getHide("transaction", "none");
  getHide("Transfer", "none");
  getHide("pay-bill-form", "block");
});
