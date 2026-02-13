import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

function Appointment() {
  const book = async () => {
    await addDoc(collection(db, "appointments"), {
      date: new Date().toDateString(),
      status: "Booked",
    });
    alert("Appointment booked");
  };

  return <button onClick={book}>Book Appointment</button>;
}

export default Appointment;
