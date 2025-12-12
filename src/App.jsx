import React, { useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const createUser = async () => {
    if (!name || !email) return alert("Name va Email kiritish shart");

    try {
      const response = await fetch(
        "https://json-api.uz/api/project/create-user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email }),
        }
      );

      const data = await response.json();
      setUsers([...users, data]);
      setName("");
      setEmail("");
    } catch (error) {
      console.error("User yaratishda xato:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Yangi User Yaratish</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
      />
      <button
        onClick={createUser}
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Yaratish
      </button>

      <h2 className="text-xl font-semibold mt-6">Yaratilgan Users:</h2>
      <ul className="mt-2">
        {users.map((user, index) => (
          <li key={index} className="border-b py-2">
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
