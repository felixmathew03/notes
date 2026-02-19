import React, { useState, useRef } from "react";
function AdminDashboard() {
  const [username, setUsername] = useState("");
  const inputRef = useRef(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form submitted");
    console.log(username, "controlled");
    console.log(inputRef.current.value);
  };
  return (
    <div className="p-8">
      <h1 className="text-3xl">Admin dashboard</h1>
      <form className="m-auto w-1/2 " onSubmit={handleSubmit}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          className="bg-white p-2 rounded-md"
        />{" "}
        <br />
        <br />
        <input
          type="text"
          ref={inputRef}
          placeholder="Enter password"
          className="bg-white p-2 rounded-md"
        />{" "}
        <br />
        <br />
        <button className="bg-amber-900 text-white p-2 rounded-md">
          Login
        </button>
      </form>
      <button
        onClick={() => inputRef.current.focus()}
        className="text-amber-900 bg-amber-400 p-2 rounded-md"
      >
        Focus password
      </button>
    </div>
  );
}
export default AdminDashboard;
