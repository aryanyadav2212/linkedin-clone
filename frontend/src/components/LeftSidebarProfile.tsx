interface ILeftSidebarProfileProps {
  profilePicture: string,
  name: string,
  title: string,
  location: string,
  education: string,
}
export function LeftSidebarProfile(props: ILeftSidebarProfileProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="h-16 bg-gray-300"></div>
      <div className="flex justify-center -mt-8">
      <img
        src={props.profilePicture}
        alt={props.name}
        className="w-20 h-20 rounded-full border-4 border-white object-cover"
      />
      <div className="text-center px-4 mt-3">
      <h2 className="text-lg font-semibold">
        {props.name}
      </h2>

      <p className="text-sm text-gray-500">
        {props.title}
      </p>

      <p className="text-sm text-gray-500 mt-1">
        {props.location}
      </p>
      </div>
      </div>
      <hr className="my-4" />
      <div className="px-4 pb-4">
      <p className="text-sm font-medium">
        {props.education}
      </p>
    </div>
    </div>
    )
}