

import { useState } from "react";
import PersonalDetails from "./Who";
import Summary from "./summary";

function App() {
  const [details, setDetails] = useState({
    fullName: "",
    birthdate: "",
    age: ""
  });

  const resetDetails = () => {
    setDetails({
      fullName: "",
      birthdate: "",
      age: ""
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ color: "purple" }}>Personal Details</h2>
      <PersonalDetails
        details={details}
        setDetails={setDetails}
        resetDetails={resetDetails}
      />

      <h2 style={{ color: "purple" }}>Summary</h2>
      <Summary details={details} />
    </div>
  );
}

export default App;
