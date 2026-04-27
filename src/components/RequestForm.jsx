import { useState } from "react";
import { assignNearest } from "../utils/assignment";

export default function RequestForm() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = () => {
    if (!name || !location) {
      alert("Fill all fields");
      return;
    }

    // ✅ CREATE newRequest FIRST
    const newRequest = {
      name,
      location,
      position: [28.61, 77.20], // demo coords (you can improve later)
    };

    // Get volunteers from storage
    const volunteers =
      JSON.parse(localStorage.getItem("volunteers")) || [];

    // Assign nearest volunteer
    const nearest = assignNearest(newRequest, volunteers);

    newRequest.assignedTo = nearest?.name || "Pending";

    // Save request
    const requests =
      JSON.parse(localStorage.getItem("requests")) || [];

    requests.push(newRequest);
    localStorage.setItem("requests", JSON.stringify(requests));

    alert("Request added & assigned!");

    // Reset form
    setName("");
    setLocation("");
  };

  return (
    <div>
      <h3>Request Help</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}