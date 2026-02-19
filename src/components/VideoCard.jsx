import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  return (
    <Link to={`/video/${video.id}`}>
      <div className="bg-white rounded-xl shadow hover:scale-105 transition">
        <video src={video.url} className="rounded-t-xl" />
        <div className="p-3 font-semibold">{video.title}</div>
      </div>
    </Link>
  );
}
