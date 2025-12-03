import { useEffect, useState, useRef } from "react";
import { socket } from "../api/socket";
import api from "../api/axios";

export default function ChatWindow({ user, contactMobile }) {
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!user?.mobile) return;
    socket.emit("register", user.mobile);
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, { senderMobile: msg.senderMobile, content: msg.content }]);
    });
    return () => socket.off("receiveMessage");
  }, [user?.mobile]);

  useEffect(() => {
    if (!user?.mobile || !contactMobile) return;
    api.get(`/chat/messages?userMobile=${user.mobile}&otherMobile=${contactMobile}`)
      .then(res => setMessages(res.data.map(m => ({
        senderMobile: m.senderMobile || (m.sender === user._id ? user.mobile : contactMobile),
        content: m.content
      }))));
  }, [user?.mobile, contactMobile, user?._id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!content.trim()) return;
    // Emit to socket for real-time
    socket.emit("sendMessage", {
      senderMobile: user.mobile,
      receiverMobile: contactMobile,
      content,
    });
    // Save to backend
    await api.post("/chat/send", {
      senderMobile: user.mobile,
      receiverMobile: contactMobile,
      content,
    });
    setMessages((prev) => [...prev, { senderMobile: user.mobile, content }]);
    setContent("");
  };

  return (
    <div className="flex flex-col h-full border rounded-lg">
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {messages.map((msg, i) => (
          <div key={i} className={`mb-2 flex ${msg.senderMobile === user.mobile ? "justify-end" : "justify-start"}`}>
            <span className={`inline-block px-3 py-2 rounded-lg ${msg.senderMobile === user.mobile ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
              {msg.content}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="flex p-2 border-t">
        <input
          value={content}
          onChange={e => setContent(e.target.value)}
          className="flex-1 border rounded-l px-2 py-1"
          placeholder="Type a message"
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} className="btn btn-primary rounded-r">Send</button>
      </div>
    </div>
  );
}