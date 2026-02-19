import VideoCard from "../components/VideoCard";
import { videos } from "../data/videos";

export default function VideoList() {
  return (
    <div className="pt-24 pb-24 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-8">All Videos</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {videos.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  );
}

