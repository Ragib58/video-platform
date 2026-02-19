import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Landing from "./pages/Landing";
import VideoList from "./pages/VideoList";
import VideoPlayer from "./pages/VideoPlayer";

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/videos" element={<VideoList />} />
        <Route path="/video/:id" element={<VideoPlayer />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
