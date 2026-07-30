import React, { useState, useEffect } from "react";

const Header: React.FC = () => {
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    fetch("http://localhost:8080/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <header>
      <h1>{message || "Loading..."}</h1>
    </header>
  );
};

export default Header;
