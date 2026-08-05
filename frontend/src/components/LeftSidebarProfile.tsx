import profileImage from "../assets/profileImages/Tony-Stark.jpg";

export function LeftSidebarProfile() {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="h-16 bg-gray-300"></div>
      <div className="flex justify-center -mt-8">
      <img
        src={profileImage}
        alt="Tony Stark"
        className="w-20 h-20 rounded-full border-4 border-white object-cover"
      />
      <div className="text-center px-4 mt-3">
      <h2 className="text-lg font-semibold">
        Tony Stark
      </h2>

      <p className="text-sm text-gray-500">
        CEO at Stark Industries
      </p>

      <p className="text-sm text-gray-500 mt-1">
        Stark Tower, New York
      </p>
      </div>
      </div>
      <hr className="my-4" />
      <div className="px-4 pb-4">
      <p className="text-sm font-medium">
        MIT
      </p>
    </div>
    </div>
    )
}