import { LeftSidebar } from "./components/LeftSidebar";
import { CreatePost } from "./components/CreatePost";
import { Post } from "./components/Post";
import { RightSidebar } from "./components/RightSidebar";
import { Topbar } from "./components/Topbar";
import profileImage from "./assets/profileImages/bruceWayne.jpg";
import postImage from "./assets/posts/wayneInterprices.jpg";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Topbar />

      <div className="max-w-7xl mx-auto mt-6 flex gap-6">
        <div className="w-1/4">
          <LeftSidebar />
        </div>

        <div className="w-2/4 flex flex-col gap-4">
          <CreatePost profilePicture={profileImage} />
          <Post 
            name="Bruce Wayne"
            profilePicture={profileImage}
            description="CEO of Wayne Enterprises"
            content="Building the future of Gotham one innovation at a time."
            photo={postImage}
            updatedAt="2h"
            premium={true}
            likeCount={42}
          />
          <Post 
            name="Clark Kent"
            profilePicture={profileImage}
            description="Editor of the Daily Planet"
            content="Excited to announce our latest Wayne Enterprises initiative."
            photo={postImage}
            updatedAt="4h"
            premium={false}
            likeCount={28}
          />
          <Post 
            name="Diana Prince"
            profilePicture={profileImage}
            description="Princess of Themyscira"
            content="Just finished an amazing training session with the Amazon warriors."
            photo={postImage}
            updatedAt="6h"
            premium={true}
            likeCount={56}
          />
        </div>

        <div className="w-1/4">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
}

export default App;