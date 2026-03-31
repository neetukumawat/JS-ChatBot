import Message from "./Message";

const ChatBox = ({ messages }) => {
  return (
    <div className="flex flex-col gap-3 p-4 h-[78vh] overflow-y-auto">
      {messages.map((msg, index) => (
        <Message key={index} text={msg.text} sender={msg.sender} />
      ))}
    </div>
  );
};

export default ChatBox;