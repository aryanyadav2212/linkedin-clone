import profileImage from "../assets/profileImages/bruceWayne.jpg";
import postImage from "../assets/posts/wayneInterprices.jpg";
import { PostBottombar } from "./PostBottombar";

export function Post() {
  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden">

      {/* Header */}
      <div className="flex justify-between items-start p-4">

        {/* Left Section */}
        <div className="flex items-center gap-3">
          <img
            src={profileImage}
            alt="Bruce Wayne"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="flex flex-col">
            <h3 className="font-semibold text-gray-900">
              Bruce Wayne
            </h3>

            <p className="text-sm text-gray-500">
              CEO of Wayne Enterprises
            </p>

            <p className="text-xs text-gray-500">
              2h • 🌍
            </p>
          </div>
        </div>

        {/* Follow Button */}
        <button className="text-blue-600 font-semibold hover:bg-blue-50 px-3 py-1 rounded-md">
          + Follow
        </button>

      </div>

      {/* Description */}
      <div className="px-4 pb-3">
        <p className="text-gray-900">
          Building the future of Gotham one innovation at a time.
          Excited to announce our latest Wayne Enterprises initiative.
        </p>
      </div>

      {/* Post Image */}
      <img
        src={postImage}
        alt="Wayne Enterprises"
        className="w-full max-h-[550px] object-cover"
      />

      {/* Bottom Bar */}
      <div className="p-3">
        <PostBottombar />
      </div>

    </article>
  );
}