const express = require("express");
const path = require("path");
const { validate, calculateBMI, getCategory } = require("../utils/bmi");

const router = express.Router();

function resultPage(content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Result</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="container">
    <h1>BMI Calculator</h1>
    ${content}
    <a href="/" class="back">Back</a>
  </div>
</body>
</html>`;
}

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

router.post("/calculate-bmi", (req, res) => {
  const { weight, height } = req.body || {};

  const error = validate(weight, height);
  if (error) {
    return res.status(400).send(resultPage(`<p class="error">${error}</p>`));
  }

  const bmi = calculateBMI(Number(weight), Number(height));
  const category = getCategory(bmi);

  res.send(
    resultPage(`
    <div class="result ${category.className}">
      <p>Your BMI: <b>${bmi.toFixed(1)}</b></p>
      <p>${category.name}</p>
    </div>`)
  );
});

module.exports = router;
