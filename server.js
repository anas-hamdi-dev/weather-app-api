require("dotenv").config();
const express = require("express");
const connectDB = require("./db");
const weatherRoutes = require("./routes/weatherRoutes");

const app = express();
app.use(express.json());

connectDB();


app.use("/api", weatherRoutes);

app.get("/", (req, res) => res.send("Simple Weather API Running"));

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
