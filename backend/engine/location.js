const locations = {
  karur: {
    latitude: 10.9601,
    longitude: 78.0766,
    timezone: "Asia/Kolkata",
  },

  vellakovil: {
    latitude: 10.9445,
    longitude: 77.4818,
    timezone: "Asia/Kolkata",
  },

  coimbatore: {
    latitude: 11.0168,
    longitude: 76.9558,
    timezone: "Asia/Kolkata",
  },

  chennai: {
    latitude: 13.0827,
    longitude: 80.2707,
    timezone: "Asia/Kolkata",
  },
};

function getLocation(place) {
  if (!place) {
    return {
      success: false,
      message: "Place is required",
    };
  }

  const key = place.trim().toLowerCase();

  if (!locations[key]) {
    return {
      success: false,
      message: "Location not found",
    };
  }

  return {
    success: true,
    data: locations[key],
  };
}

module.exports = getLocation;