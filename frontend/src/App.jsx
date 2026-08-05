import { useState } from "react";
import BirthForm from "./components/BirthForm";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "700px",
        margin: "auto",
        fontFamily: "Arial",
      }}
    >
      <h1>🔯 AstroCal</h1>

      <BirthForm setResult={setResult} />

      <hr />

      <h2>Engine Output</h2>

      {result ? (
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Birth Details</h3>

          <p><b>Date:</b> {result.birth?.dob}</p>
          <p><b>Time:</b> {result.birth?.time}</p>
          <p><b>Place:</b> {result.birth?.place}</p>

          <hr />

          <h3>Location</h3>

          <p><b>Latitude:</b> {result.location?.latitude}</p>
          <p><b>Longitude:</b> {result.location?.longitude}</p>
          <p><b>Timezone:</b> {result.location?.timezone}</p>

          <hr />

          <h3>Astronomy</h3>

          <p><b>Julian Day:</b> {result.julianDay?.julianDay}</p>

          <hr />

          <h3>Planet Positions</h3>

          <p><b>☉ Sun:</b> {result.planets?.sun}</p>
          <p><b>☽ Moon:</b> {result.planets?.moon}</p>
          <p><b>♂ Mars:</b> {result.planets?.mars}</p>
          <p><b>☿ Mercury:</b> {result.planets?.mercury}</p>
          <p><b>♃ Jupiter:</b> {result.planets?.jupiter}</p>
          <p><b>♀ Venus:</b> {result.planets?.venus}</p>
          <p><b>♄ Saturn:</b> {result.planets?.saturn}</p>
          <p><b>☊ Rahu:</b> {result.planets?.rahu}</p>
          <p><b>☋ Ketu:</b> {result.planets?.ketu}</p>

          <hr />

          <h3>Status</h3>

          <p>{result.message}</p>
        </div>
      ) : (
        <p>No calculation yet.</p>
      )}
    </div>
  );
}

export default App;