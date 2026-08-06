
type CreatePostButtonProps = {
  Icon: any;
  title: string;
  color: string;
};

export function CreatePostButton({
  Icon,
  title,
  color,
}: CreatePostButtonProps) {
  return (
    <button
      className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-gray-100"
    >
      <Icon className={color} size={22} />

      <span className="font-medium text-gray-600">
        {title}
      </span>
    </button>
  );
}