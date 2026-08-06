
type SettingItemProps = {
  title: string;
  Icon: any;
};

export function SettingItem({
  title,
  Icon,
}: SettingItemProps) {
  return (
    <button className="w-full flex items-center gap-3 p-2 hover:bg-gray-100 rounded-md">

      <Icon size={18} />

      <span>{title}</span>

    </button>
  );
}