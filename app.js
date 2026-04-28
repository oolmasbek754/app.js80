import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const handleShow = () => {
    setText(name ? `Salom, ${name}!` : "Ism yozilmagan");
  };

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>My Simple App</h1>

      <input
        placeholder="Ism yoz..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={handleShow}>Salom ko‘rsat</button>

      <h2>{text}</h2>

      <hr />

      <h2>Count: {count}</h2>

      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
    </div>
  );
}

export default App;
