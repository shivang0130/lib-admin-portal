const DashboardLeftPanel = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-5 space-y-4">

      <h3 className="font-semibold text-lg">Guest Details</h3>

      <div className="text-sm text-gray-700 space-y-1">
        <p><strong>Name:</strong> Gregory Wilson</p>
        <p><strong>Company:</strong> Green Hat</p>
        <p><strong>Country:</strong> Denmark</p>
        <p><strong>Email:</strong> wilsonworking86@gmail.com</p>
        <p><strong>Phone:</strong> +45 60 63 34 25</p>
      </div>

      <hr />

      <div className="text-sm">
        <p><strong>Check-in:</strong> 17/05/2020</p>
        <p><strong>Check-out:</strong> 21/05/2020</p>
        <p><strong>Nights:</strong> 4</p>
      </div>

    </div>
  );
};

export default DashboardLeftPanel;
