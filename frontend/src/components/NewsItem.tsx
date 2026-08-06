interface INewsItemProps {
  title: string;
  readers: string;
};

export function NewsItem(props: INewsItemProps) {
  return (
    <div>

      <h3 className="font-medium text-sm">
        • {props.title}
      </h3>

      <p className="text-xs text-gray-500">
        {props.readers}
      </p>

    </div>
  );
}