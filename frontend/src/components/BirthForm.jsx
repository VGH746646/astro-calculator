import { useState } from "react";

function BirthForm({ setResult }) {
  const [birthData, setBirthData] = useState({
    dob: "",
    time: "",
    place: "",
  });

  const handleChange = (e) => {
    setBirthData({
      ...birthData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:5000/calculate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(birthData),
      });

      const result = await response.json();
      console.log(result);

      // Display backend response on the page
      setResult(result);

      if (!response.ok) {
        return;
      }
    } catch (error) {
      console.error(error);

      setResult({
        success: false,
        message: "Cannot connect to backend.",
      });
    }
  };

  return (
    <div>
      <h2>Birth Details</h2>

      <div>
        <label>Date of Birth</label>
        <br />
        <input
          type="date"
          name="dob"
          value={birthData.dob}
          onChange={handleChange}
        />
      </div>

      <br />

      <div>
        <label>Time of Birth</label>
        <br />
        <input
          type="time"
          name="time"
          value={birthData.time}
          onChange={handleChange}
        />
      </div>

      <br />

      <div>
        <label>Place of Birth</label>
        <br />
        <input
          type="text"
          name="place"
          placeholder="Enter city or village"
          value={birthData.place}
          onChange={handleChange}
        />
      </div>

      <br />

      <button onClick={handleSubmit}>
        Calculate Horoscope
      </button>
    </div>
  );
}

export default BirthForm;