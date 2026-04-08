const DashboardRightPanel = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-5 space-y-6">

      <h3 className="font-semibold text-lg">Accommodation</h3>

      <div className="border rounded-md p-4">
        <p className="font-medium">Improved Standard · Room 113</p>
        <p className="text-sm text-gray-500">3 guests · $96/night</p>
        <p className="mt-2 font-semibold">$288</p>
      </div>

      <h3 className="font-semibold text-lg">Extras</h3>
      <div className="border rounded-md p-4 text-sm">
        Baby bed · 4 × $16 = <strong>$64</strong>
      </div>

      <div className="flex justify-end text-lg font-semibold">
        Total: $352
      </div>

    </div>
  );
};

export default DashboardRightPanel;
