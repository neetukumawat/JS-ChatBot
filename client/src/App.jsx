import { useState } from "react";
import ChatBox from "./components/ChatBox";
import InputBox from "./components/InputBox";
import Navbar from "./components/Navbar";
import { sendMessage } from "./services/api";

const App = () => {
  
  const [messages, setMessages] = useState([]);

  const handleSend = async (text) => {
    // user message
    const userMessage = { text, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const reply = await sendMessage(text);

      const botMessage = { text: reply, sender: "bot" };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <ChatBox messages={messages} />
      <InputBox onSend={handleSend} />
    </div>
  );
};

export default App;