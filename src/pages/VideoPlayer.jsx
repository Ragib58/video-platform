import { useState } from "react";
import { useParams } from "react-router-dom";
import { videos } from "../data/videos";

export default function VideoPlayer() {
  const { id } = useParams();
  const video = videos.find((v) => v.id === Number(id));

  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  if (!video) return <div className="pt-24">Video Not Found</div>;

  const addComment = () => {
    if (!text.trim()) return;

    setComments([
      {
        user: "Demo User",
        avatar: "D",
        text,
        time: "Just now",
      },
      ...comments,
    ]);

    setText("");
  };

  return (
    <div className="pt-24 pb-24 max-w-4xl mx-auto px-6">

      {/* Video */}
      <video
        controls
        src={video.url}
        className="w-full rounded-xl shadow-xl"
      />

      <h2 className="text-2xl font-bold mt-4">{video.title}</h2>

      {/* Like */}
      <button
        onClick={() => setLikes(likes + 1)}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-xl"
      >
        👍 Like ({likes})
      </button>

      {/* Comment Section */}
      <div className="mt-10">

        <h3 className="text-xl font-bold mb-4">
          {comments.length} Comments
        </h3>

        {/* Add Comment */}
        <div className="flex gap-3 mb-8 items-start">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            D
          </div>

          <div className="flex-1">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a comment..."
              className="w-full border-b outline-none py-2"
            />

            <div className="flex justify-end mt-2 gap-2">
              <button
                onClick={() => setText("")}
                className="px-4 py-1 rounded-full hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={addComment}
                className="bg-blue-600 text-white px-4 py-1 rounded-full"
              >
                Comment
              </button>
            </div>
          </div>
        </div>

        {/* Comment List */}
        <div className="space-y-6">
          {comments.map((c, i) => (
            <div key={i} className="flex gap-4">

              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold">
                {c.avatar}
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{c.user}</span>
                  <span className="text-sm text-gray-500">{c.time}</span>
                </div>
                <p className="text-gray-800 mt-1">{c.text}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
