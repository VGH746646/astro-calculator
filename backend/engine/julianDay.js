function calculateJulianDay(dob, time) {
  const date = new Date(`${dob}T${time}:00`);

  const julianDay =
    date.getTime() / 86400000 + 2440587.5;

  return {
    success: true,
    data: {
      julianDay: Number(julianDay.toFixed(5)),
    },
  };
}

module.exports = calculateJulianDay;