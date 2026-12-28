const form = document.getElementById("input-celcius");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const value = event.target.celcius.value;

  const rea = (4 / 5) * value;
  const fah = (9 / 5) * value + 32;
  const kel = value + 27315 / 100;

  const celValue = document.createElement("p");
  const reaValue = document.createElement("p");
  const fahValue = document.createElement("p");
  const kelValue = document.createElement("p");

  const container = document.getElementById("container");
  console.log(container);
  const historyContainer = document.createElement("div");

  container.prepend(historyContainer);

  celValue.textContent = `Celcius   : ${value}`;
  reaValue.textContent = `Reamur    : ${rea}`;
  fahValue.textContent = `Fahrenheit: ${fah}`;
  kelValue.textContent = `Kelvin    : ${kel}`;

  historyContainer.append(celValue);
  historyContainer.append(reaValue);
  historyContainer.append(fahValue);
  historyContainer.append(kelValue);
});
