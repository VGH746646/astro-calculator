const express = require("express");
const cors = require("cors");

const validateBirthData = require("./engine/input");
const getLocation = require("./engine/location");
const calculateJulianDay = require("./engine/julianDay");
const getPlanetPositions = require("./engine/planets");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("🚀 AstroCal Backend Running");
});

// Calculate Route
app.post("/calculate", (req, res) => {
  // Step 1 - Validate Input
  const validation = validateBirthData(req.body);

  if (!validation.success) {
    return res.status(400).json(validation);
  }

  // Step 2 - Get Location
  const location = getLocation(req.body.place);

  if (!location.success) {
    return res.status(404).json(location);
  }

  // Step 3 - Calculate Julian Day
  const jd = calculateJulianDay(
    req.body.dob,
    req.body.time
  );

  // Step 4 - Planet Positions
  const planets = getPlanetPositions(jd.data.julianDay);

  // Step 5 - Final Response
  res.json({
    success: true,
    message: "Birth details processed",

    birth: {
      dob: req.body.dob,
      time: req.body.time,
      place: req.body.place,
    },

    location: location.data,

    julianDay: jd.data,

    planets: planets.data,
  });
}); // <-- THIS WAS MISSING

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});