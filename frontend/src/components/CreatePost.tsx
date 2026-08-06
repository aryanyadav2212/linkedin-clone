import { Image, Video, FileText } from "lucide-react";
import { CreatePostButton } from "./CreatePostButton.tsx";
interface ICreatePostProps {
  profilePicture: string;
}
export function CreatePost(props: ICreatePostProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4">

      {/* Top Section */}
      <div className="flex items-center gap-3">

        <img
          src={props.profilePicture}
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