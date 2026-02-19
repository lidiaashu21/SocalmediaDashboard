import { useState } from "react";
export default function CommentSection() {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const addComment = () => {
    if (!text) return;
    const newCommit = {
      id: Date.now(),
      text,
    };
    setComments((prev) => [newCommit, ...prev]);
    setText("");
    setTimeout(() => {
      console.log("commentsaved to server");
    }, 500);
  };
  return (
    <div className="mt-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write comment ..."
        className="border p-1 mr-2"
      />
      <button onClick={addComment}>Post</button>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>{c.text}</li>
        ))}
      </ul>
    </div>
  );
}
