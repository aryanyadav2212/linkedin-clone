type AnalyticsProps = {
  viewers: number;
  impressions: number;
};

export function Analytics({
  viewers,
  impressions,
}: AnalyticsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4">

      <div className="flex justify-between">
        <p>Profile viewers</p>
        <p className="text-blue-600 font-semibold">
          {viewers}
        </p>
      </div>

      <div className="flex justify-between mt-2">
        <p>Post impressions</p>
        <p className="text-blue-600 font-semibold">
          {impressions}
        </p>
      </div>

    </div>
  );
}