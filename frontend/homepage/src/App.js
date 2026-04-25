import { useState } from "react";

function App() {
  const [question, setQuery] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
      });

      const data = await res.json();
      setAnswer(data.answer);
    } catch (err) {
      console.log("start");
      console.error(err);
      console.log("end");

      setAnswer("Error connecting to backend");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ask Something</h1>

      <input
        type="text"
        value={question}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter your query"
      />

      <button onClick={handleSubmit}>Ask</button>

      <h3>Answer:</h3>
      <p>{answer}</p>
    </div>
  );
}

export default App;