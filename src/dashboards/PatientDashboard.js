import React, { useState, useEffect } from "react";
import {
  saveAppointment,
  saveChat,
  getChats
} from "../utils/storage";

function PatientDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [chatText, setChatText] = useState("");
  const [chatList, setChatList] = useState([]);

  useEffect(() => {
    setChatList(getChats());
  }, []);

  const bookAppointment = () => {
    if (!date || !time) {
      alert("Select date & time");
      return;
    }

    saveAppointment({
      date,
      time,
      patient: "Demo Patient"
    });

    alert("✅ Appointment booked successfully");
    setShowForm(false);
    setDate("");
    setTime("");
  };

  const sendChat = () => {
    if (!chatText) return;

    const msg = {
      sender: "Patient",
      text: chatText,
      time: new Date().toLocaleTimeString()
    };

    saveChat(msg);
    setChatList([...chatList, msg]);
    setChatText("");
  };

  return (
    <div className="page">
      <h1>Patient Dashboard</h1>

      <button onClick={() => setShowForm(true)}>Book Appointment</button>

      {showForm && (
        <div>
          <h3>Appointment</h3>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <br /><br />
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          <br /><br />
          <button onClick={bookAppointment}>Confirm</button>
        </div>
      )}

      <hr />

      <h2>Chat</h2>
      {chatList.map((c, i) => (
        <p key={i}>
          <b>{c.sender}:</b> {c.text} <small>({c.time})</small>
        </p>
      ))}

      <input
        value={chatText}
        onChange={(e) => setChatText(e.target.value)}
        placeholder="Type message"
      />
      <button onClick={sendChat}>Send</button>

      <hr />

      <h2>Nutrition Analysis</h2>
      <p>Calories: 1800</p>
      <p>Protein: 60g</p>
      <p>Carbs: 200g</p>
    </div>
  );
}

export default PatientDashboard;
