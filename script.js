const form = $("#input-celcius");
const arrData = [];

form.on("submit", function (event) {
  event.preventDefault();

  const celcius = Number(event.target.celcius.value);

  console.log(celcius);

  if (Number.isNaN(celcius)) {
    window.alert("Please enter number only!");
  } else {
    console.log(celcius);
    const rea = (4 / 5) * celcius;
    const fah = (9 / 5) * celcius + 32;
    const kel = celcius + 27315 / 100;

    const celValue = $("<p>");
    const reaValue = $("<p>");
    const fahValue = $("<p>");
    const kelValue = $("<p>");

    const container = $("#container");
    const historyContainer = $("<div>");

    container.prepend(historyContainer);

    kelValue.addClass("margin");

    celValue.text(`Celcius   : ${celcius}`);
    reaValue.text(`Reamur    : ${rea}`);
    fahValue.text(`Fahrenheit: ${fah}`);
    kelValue.text(`Kelvin    : ${kel}`);

    historyContainer.append(celValue);
    historyContainer.append(reaValue);
    historyContainer.append(fahValue);
    historyContainer.append(kelValue);
  }
});
