import React, { useState } from "react";

function Forms() {
  const [data, setdata] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value });
  };
  const submitcontrol = (e) => {
    e.preventDefault();
    console.log(data);
  };
  return (
    <div>
      <form onSubmit={submitcontrol}>
        <label>Email</label>
        <input
          type="text"
          name="email"
          value={data.email}
          onChange={handleChange}
        ></input>
        <label>Password</label>
        <input
          type="text"
          name="password"
          value={data.password}
          onChange={handleChange}
        ></input>
        <button>submit here</button>
      </form>
    </div>
  );
}

export default Forms;
