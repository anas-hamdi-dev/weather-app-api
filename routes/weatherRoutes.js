const express = require("express");
const weatherRouter = express.Router();
const wheatherController = require("../controllers/wheatherController");

exports.weatherRouter.get("/:city", wheatherController);





