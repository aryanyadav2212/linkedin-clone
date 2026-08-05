import { NewsItem } from "./NewsItem";
export function NewsCard() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4">

      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-lg">
          LinkedIn News
        </h2>

        ℹ️
      </div>

      <div className="mt-4 space-y-3">

        <NewsItem
          title="AI jobs continue to grow"
          readers="12,324 readers"
        />

        <NewsItem
          title="Open-source LLMs gain momentum"
          readers="9,203 readers"
        />

        <NewsItem
          title="Tech hiring rebounds"
          readers="7,410 readers"
        />

      </div>

      <button className="mt-4 text-gray-500 hover:text-black">
        Show more
      </button>

    </div>
  );
}