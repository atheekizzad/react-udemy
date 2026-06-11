import React, { useEffect, useState } from "react";
import axios from "axios";
function Post2() {
  const [post, setpost] = useState({ id: "", title: "", body: "" });
  const handleChange = (e) => {
    setpost({ ...post, [e.target.name]: e.target.value });
  };
  const submitcontrol = (e) => {
    e.preventDefault();
    axios
      .post("https://jsonplaceholder.typicode.com/posts", post)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      <form onSubmit={submitcontrol}>
        <input
          type="text"
          name="id"
          value={post.id}
          onChange={handleChange}
        ></input>
        <input
          type="text"
          name="title"
          value={post.title}
          onChange={handleChange}
        ></input>
        <input
          type="text"
          name="body"
          value={post.body}
          onChange={handleChange}
        ></input>
        <button type="submit">click</button>
      </form>
    </div>
  );
}

export default Post2;
