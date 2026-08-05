function getPlanetPositions(julianDay) {
  return {
    success: true,
    data: {
      sun: "Loading...",
      moon: "Loading...",
      mars: "Loading...",
      mercury: "Loading...",
      jupiter: "Loading...",
      venus: "Loading...",
      saturn: "Loading...",
      rahu: "Loading...",
      ketu: "Loading...",
    },
  };
}

module.exports = getPlanetPositions;