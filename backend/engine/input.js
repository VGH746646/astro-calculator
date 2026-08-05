function validateBirthData(birthData) {
  const { dob, time, place } = birthData;

  // Date Validation
  if (!dob || dob.trim() === "") {
    return {
      success: false,
      message: "Date of Birth is required",
    };
  }

  // Time Validation
  if (!time || time.trim() === "") {
    return {
      success: false,
      message: "Time of Birth is required",
    };
  }

  // Place Validation
  if (!place || place.trim() === "") {
    return {
      success: false,
      message: "Place of Birth is required",
    };
  }

  // Future Date Validation
  const birthDate = new Date(`${dob}T${time}`);
  const currentDate = new Date();

  if (birthDate > currentDate) {
    return {
      success: false,
      message: "Birth date cannot be in the future",
    };
  }

  return {
    success: true,
    message: "Birth data is valid",
    data: birthData,
  };
}

module.exports = validateBirthData;