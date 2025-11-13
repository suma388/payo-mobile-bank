document
  .getElementById("login-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const number = document.getElementById("number-fild").value;
    const pin = document.getElementById("pin-fild").value;
    const pinNumber = parseInt(pin);
    if (number.length === 11) {
      if (pinNumber === 1234) {
        window.location.href = "main.html";
      } else {
        alert("Invalid pin number");
      }
    } else {
      alert("Enter valid mobile number");
    }
  });
