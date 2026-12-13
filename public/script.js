document.getElementById("bmi-form").addEventListener("submit", (e) => {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);

  if (!(weight > 0) || !(height > 0)) {
    e.preventDefault();
    alert("Please enter positive numbers for weight and height.");
  }
});
