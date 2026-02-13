import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

function Prescription() {
  const add = async () => {
    await addDoc(collection(db, "prescriptions"), {
      note: "Take medicine twice a day",
    });
    alert("Prescription saved");
  };

  return <button onClick={add}>Add Prescription</button>;
}

export default Prescription;
