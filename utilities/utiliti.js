function getInputValueById(id) {
  const value = document.getElementById(id).value;
  const convertedValue = parseFloat(value);
  return convertedValue;
}
function getInnerTextById(id) {
  const value = document.getElementById(id).innerText;
  const convertedValue = parseFloat(value);
  return convertedValue;
}
function setInnerText(id, value) {
  document.getElementById(id).innerText = value;
}
function getHide(id, style) {
  document.getElementById(id).style.display = style;
}
