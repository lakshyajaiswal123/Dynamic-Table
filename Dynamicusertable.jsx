import React, { useState } from "react";

export default function Dynamicusertable() {
  const [users, setUsers] = useState([
    {
      name: "Virat Kohli",
      email: "virat@gmail.com",
      role: "Batter",
      transactions: "41",
      totalPoints: "124",
      activePoints: "42",
      registeredAt: new Date().toLocaleString(),
    },
    {
      name: "Mitchell Starc",
      email: "starc@gmail.com",
      role: "Bowler",
      transactions: "41",
      totalPoints: "124",
      activePoints: "42",
      registeredAt: new Date().toLocaleString(),
    },
  ]);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "",
  });

  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const addUser = () => {
    if (!newUser.name || !newUser.email || !newUser.role) {
      alert("All fields are required!");
      return;
    }

    const newEntry = {
      ...newUser,
      transactions: "41",
      totalPoints: "124",
      activePoints: "42",
      registeredAt: new Date().toLocaleString(), // 🕒 Real-time date
    };

    setUsers([...users, newEntry]);
    setNewUser({ name: "", email: "", role: "" }); // reset form
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold underline mb-6 text-center text-gray-800">
        Members Table
      </h2>

      {/* ADD USER FORM */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={newUser.name}
          onChange={handleChange}
          className="border border-gray-400 rounded-lg p-2 w-60"
        />
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={newUser.email}
          onChange={handleChange}
          className="border border-gray-400 rounded-lg p-2 w-60"
        />
        <input
          type="text"
          name="role"
          placeholder="Enter Role"
          value={newUser.role}
          onChange={handleChange}
          className="border border-gray-400 rounded-lg p-2 w-60"
        />
        <button
          onClick={addUser}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
        >
          Add User
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white shadow-lg rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border">S.No</th>
              <th className="p-3 border text-left">Full Name</th>
              <th className="p-3 border text-left">Email</th>
              <th className="p-3 border text-left">Registration Date</th>
              <th className="p-3 border">Transactions</th>
              <th className="p-3 border">Total Points</th>
              <th className="p-3 border">Active Points</th>
              <th className="p-3 border">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50 transition-all border-b"
              >
                <td className="p-3 border text-center">{index + 1}</td>
                <td className="p-3 border text-center">
                  {/* 🟢 Green Dot */}
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  {user.name}
                </td>
                <td className="p-3 border">{user.email}</td>
                <td className="p-3 border">{user.registeredAt}</td>
                <td className="p-3 border text-center">{user.transactions}</td>
                <td className="p-3 border text-center">{user.totalPoints}</td>
                <td className="p-3 border text-center">{user.activePoints}</td>
                <td className="p-3 border text-center">{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
