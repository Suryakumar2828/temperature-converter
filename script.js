const calculateTemp = () => {
  const inputTemp = parseFloat(document.getElementById('temp').value);
  const tempSelected = document.getElementById('temp_diff').value;
  let resultText = "";

  if (isNaN(inputTemp)) {
    document.getElementById("result").innerHTML = "❌ Please enter a valid number.";
    return;
  }

  // Celsius to others
  if (tempSelected === "cel") {
    resultText = `${((inputTemp * 9/5) + 32).toFixed(2)} °F | ${(inputTemp + 273.15).toFixed(2)} K`;
  }
  // Fahrenheit to others
  else if (tempSelected === "fah") {
    resultText = `${((inputTemp - 32) * 5/9).toFixed(2)} °C | ${(((inputTemp - 32) * 5/9) + 273.15).toFixed(2)} K`;
  }
  // Kelvin to others
  else if (tempSelected === "kel") {
    resultText = `${(inputTemp - 273.15).toFixed(2)} °C | ${(((inputTemp - 273.15) * 9/5) + 32).toFixed(2)} °F`;
  }

  document.getElementById("result").innerHTML = `✅ Converted: ${resultText}`;
};
