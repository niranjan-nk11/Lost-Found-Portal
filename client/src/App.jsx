import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "lost",
    location: "",
    date: ""
  });

  // get data from backend
  useEffect(() => {
    axios.get("hhttp://localhost:5000/api/items")
      .then(res => setItems(res.data));
  }, []);

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/items", form);
    alert("Item added!");
    window.location.reload();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lost & Found App</h1>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Item Name" onChange={handleChange} /><br/>
        <input name="description" placeholder="Description" onChange={handleChange} /><br/>
        <input name="location" placeholder="Location" onChange={handleChange} /><br/>
        <input name="date" type="date" onChange={handleChange} /><br/>

        <select name="type" onChange={handleChange}>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select><br/>

        <button type="submit">Submit</button>
      </form>

      <hr />

      {/* Display Items */}
      {items.map((item, i) => (
        <div key={i} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h3>{item.title} ({item.type})</h3>
          <p>{item.description}</p>
          <p>Location: {item.location}</p>
          <p>Date: {item.date}</p>
        </div>
      ))}
    </div>
  );
}

export default App;