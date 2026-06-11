import React, { useEffect, useState } from "react";
import axios from "axios";
function Post() {
  const [post, setpost] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setpost(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div>
      <h1>list of posts</h1>
      <ul>
        {post.map((pos) => (
          <li key={pos.id}>{pos.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default Post;
