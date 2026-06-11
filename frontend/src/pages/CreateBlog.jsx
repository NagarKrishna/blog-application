import { useState } from "react";
import axios from "axios";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/blogs", {
        title,
        content,
      });

      alert("Blog Created Successfully");

      setTitle("");
      setContent("");
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  return (
    <div>
      <h1>Create Blog</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Blog Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="6"
          cols="40"
        />

        <br /><br />

        <button type="submit">
          Create Blog
        </button>
      </form>
    </div>
  );
}

export default CreateBlog;