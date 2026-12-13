const express = require("express");
const path = require("path");
const bmiRoutes = require("./routes/bmiRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", bmiRoutes);

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});