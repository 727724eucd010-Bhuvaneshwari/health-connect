import { addDoc, collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";

function Chat() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    return onSnapshot(collection(db, "messages"), snap =>
      setMessages(snap.docs.map(d => d.data()))
    );
  }, []);

  const send = async () => {
    const text = document.getElementById("msg").value;
    await addDoc(collection(db, "messages"), { text });
  };

  return (
    <div>
      <h3>Chat</h3>
      {messages.map((m, i) => <p key={i}>{m.text}</p>)}
      <input id="msg" />
      <button onClick={send}>Send</button>
    </div>
  );
}

export default Chat;
