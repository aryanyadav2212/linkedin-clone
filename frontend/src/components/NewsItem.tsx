type NewsItemProps = {
  title: string;
  readers: string;
};

export function NewsItem({
  title,
  readers,
}: NewsItemProps) {
  return (
    <div>

      <h3 className="font-medium text-sm">
        • {title}
      </h3>

      <p className="text-xs text-gray-500">
        {readers}
      </p>

    </div>
  );
}