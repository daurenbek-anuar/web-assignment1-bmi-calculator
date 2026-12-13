function isValidNumber(value) {
  if (value === undefined || String(value).trim() === "") return false;
  const num = Number(value);
  return Number.isFinite(num) && num > 0;
}

function validate(weight, height) {
  if (!isValidNumber(weight) || !isValidNumber(height)) {
    return "Weight and height must be numbers greater than 0.";
  }
  return null;
}

function calculateBMI(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { name: "Underweight", className: "underweight" };
  if (bmi < 25) return { name: "Normal weight", className: "normal" };
  if (bmi < 30) return { name: "Overweight", className: "overweight" };
  return { name: "Obese", className: "obese" };
}

module.exports = { validate, calculateBMI, getCategory };
