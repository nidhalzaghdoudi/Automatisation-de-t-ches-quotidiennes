import React, { useState } from "react";

function App() {
  const [emailData, setEmailData] = useState({
    recipient: "",
    subject: "",
    body: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmailData({
      ...emailData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://127.0.0.1:5000/send_email", {
        method: "GET", // Utilise GET ici
      });
  
      const result = await response.json();
      alert(result.message); // Affiche le résultat de l'API
    } catch (error) {
      console.error("Error:", error);
    }
  };
  

    

  return (
    <div className="App">
      <h1>Envoyer un E-mail</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Destinataire:</label>
          <input
            type="email"
            name="recipient"
            value={emailData.recipient}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Sujet:</label>
          <input
            type="text"
            name="subject"
            value={emailData.subject}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Corps du message:</label>
          <textarea
            name="body"
            value={emailData.body}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}

export default App;
