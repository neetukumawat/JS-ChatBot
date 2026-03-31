const Message = ({ text, sender }) => {
  return (
    <div
      className={`p-3 rounded-lg max-w-[70%] ${
        sender === "user"
          ? "bg-blue-500 text-white self-end"
          : "bg-gray-200 text-black self-start"
      }`}
    >
      {text}
    </div>
  );
};

export default Message;