import React, { useEffect, useState } from "react";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [username, setUsername] = useState("Guest");

  let socket;

  useEffect(() => {
    socket = new WebSocket("ws://localhost/chat");

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      setMessages((prev) => [...prev, data]);
    };

    return () => socket.close();
  }, []);

  const sendMessage = () => {
    socket.send(
      JSON.stringify({
        user: username,
        message: message,
      }),
    );

    setMessage("");
  };

  return (
    <div className="container mt-4">
      <h2>WebSocket Chat</h2>

      <div className="card">
        <div
          className="card-body"
          style={{ height: "400px", overflowY: "scroll" }}
        >
          {messages.map((msg, index) => (
            <div key={index}>
              <strong>{msg.user}</strong>: {msg.message}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <input
          className="form-control mb-2"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />

        <input
          className="form-control mb-2"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message"
        />

        <button className="btn btn-primary" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;
