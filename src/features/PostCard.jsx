import { useState, useTransition } from "react";
import CommentSection from "./CommentSection";
export default function PostCard({ post }) {
  const [likes, setlikes] = useState(post.likes);
  const [isPending, startTransition] = useTransition();
  const handleLike = () => {
    setlikes((prev) => prev + 1);
    startTransition(() => {
      setTimeout(() => {
        console.log("Saved to Server");
      }, 500);
    });
  };
  return (
    <div className="border p-4 rounded mb-4 bg-white dark:bg-gray-800">
      <button onClick={handleLike}>
        👍{likes} {isPending && "..."}
      </button>
      <CommentSection />
    </div>
  );
}
