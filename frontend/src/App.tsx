import { LeftSidebar } from "./components/LeftSidebar";
import { CreatePost } from "./components/CreatePost";
import { Post } from "./components/Post";
import { RightSidebar } from "./components/RightSidebar";
import { Topbar } from "./components/Topbar";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Topbar />

      <div className="max-w-7xl mx-auto mt-6 flex gap-6">
        <div className="w-1/4">
          <LeftSidebar />
        </div>

        <div className="w-2/4 flex flex-col gap-4">
          <CreatePost />
          <Post />
          <Post />
          <Post />
        </div>

        <div className="w-1/4">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
}

export default App;