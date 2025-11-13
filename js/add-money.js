document
  .getElementById("add-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const mobileNumber = document.getElementById("number-fild").value;
    const amount = document.getElementById("amount-fild").value;
    const convertedAmount = parseFloat(amount);
    const pin = document.getElementById("pin-fild").value;
    const convertedPin = parseInt(pin);
    const mainBalance = document.getElementById("main-balance").innerText;
    const convertedBalance = parseFloat(mainBalance);
    if (mobileNumber.length === 11) {
      if (convertedPin === 1234) {
        const sum = convertedBalance + convertedAmount;
        document.getElementById("main-balance").innerText = sum;
      } else {
        alert("Invalid pin");
      }
    } else {
      alert("Enter valid mobile number");
    }
  });
