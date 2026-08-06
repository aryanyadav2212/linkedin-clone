import profileImage from "../assets/profileImages/Tony-Stark.jpg";
import { Image, Video, FileText } from "lucide-react";
import { CreatePostButton } from "./CreatePostButton.tsx";

export function CreatePost() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4">

      {/* Top Section */}
      <div className="flex items-center gap-3">

        <img
          src={profileImage}
          alt="Profile"
          className="w-12 h-12 rounded-full object-cover"
        />

        <button
          className="flex-1 border border-gray-400 rounded-full text-left px-5 py-3 hover:bg-gray-100 text-gray-600 font-medium"
        >
          Start a post
        </button>

      </div>

      {/* Bottom Section */}

      <div className="flex justify-around mt-4">

        <CreatePostButton
          Icon={Video}
          title="Video"
          color="text-green-600"
        />

        <CreatePostButton
          Icon={Image}
          title="Photo"
          color="text-blue-500"
        />

        <CreatePostButton
          Icon={FileText}
          title="Write article"
          color="text-orange-500"
        />

      </div>

    </div>
  );
}