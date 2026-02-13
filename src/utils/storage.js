// Save appointment
export const saveAppointment = (appointment) => {
  const appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.push(appointment);
  localStorage.setItem("appointments", JSON.stringify(appointments));
};

// Get appointments
export const getAppointments = () => {
  return JSON.parse(localStorage.getItem("appointments")) || [];
};

// Save chat message
export const saveChat = (msg) => {
  const chats = JSON.parse(localStorage.getItem("chats")) || [];
  chats.push(msg);
  localStorage.setItem("chats", JSON.stringify(chats));
};

// Get chat messages
export const getChats = () => {
  return JSON.parse(localStorage.getItem("chats")) || [];
};
