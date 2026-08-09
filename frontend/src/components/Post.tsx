import { PostBottombar } from "./PostBottombar";
export interface IPost {
  name : string,
  profilePicture : string,
  description : string,
  content : string,
  photo?: string,
  updatedAt : string,
  premium : boolean,
  likeCount : number,
}
export function Post(props : IPost) {
  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden">

      {/* Header */}
      <div className="flex justify-between items-start p-4">

        {/* Left Section */}
        <div className="flex items-center gap-3">
          <img
            src={props.profilePicture}
            alt={props.name}
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="flex flex-col">
            <h3 className="font-semibold text-gray-900">
              {props.name}
            </h3>

            <p className="text-sm text-gray-500">
              {props.description}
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
          {props.content}
        </p>
      </div>

      {/* Post Image */}
      <img
        src={props.photo}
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