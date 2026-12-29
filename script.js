const form = document.getElementById("input-celcius");
const arrData = [];

form.addEventListener("submit", function (event) {
  event.preventDefault();

  //   const data = Object.fromEntries(from.fromEntries())

  const value = Number(event.target.celcius.value);

  if (Number.isNaN(value)) {
    window.alert("Please enter number only!");
  } else {
    console.log(value);
    const rea = (4 / 5) * value;
    const fah = (9 / 5) * value + 32;
    const kel = value + 27315 / 100;

    const celValue = document.createElement("p");
    const reaValue = document.createElement("p");
    const fahValue = document.createElement("p");
    const kelValue = document.createElement("p");

    const container = document.getElementById("container");
    const historyContainer = document.createElement("div");

    container.prepend(historyContainer);

    kelValue.classList.add("margin");

    celValue.textContent = `Celcius   : ${value}`;
    reaValue.textContent = `Reamur    : ${rea}`;
    fahValue.textContent = `Fahrenheit: ${fah}`;
    kelValue.textContent = `Kelvin    : ${kel}`;

    historyContainer.append(celValue);
    historyContainer.append(reaValue);
    historyContainer.append(fahValue);
    historyContainer.append(kelValue);
  }
});
