//client/src/component/pages/dashboard/dashboard.jsx

import {
  MdVerifiedUser,
  MdPhoneAndroid,
  MdLocalLibrary,
  MdWarningAmber,
} from "react-icons/md";

const Dashboard = () => {
  return (
   <div className="p-6 md:p-8 lg:p-10 space-y-8 bg-white min-h-full">

      {/* ================= HEADER ================= */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h1 className="text-2xl font-semibold text-gray-800">
          Welcome to Gurukul Library 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Complete your verification to activate your library and start accepting bookings.
        </p>
      </div>

      {/* ================= ALERT ================= */}
      <div className="flex items-start gap-4 bg-yellow-50 border border-yellow-200 rounded-xl p-5">
        <MdWarningAmber className="text-yellow-600 text-3xl mt-1" />
        <div>
          <h3 className="font-semibold text-yellow-800">
            Verification Pending
          </h3>
          <p className="text-sm text-yellow-700 mt-1">
            Your account is currently under review. Please complete the pending verifications below.
          </p>
        </div>
      </div>

      {/* ================= VERIFICATION CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <VerificationCard
          icon={<MdVerifiedUser />}
          title="Aadhaar Verification"
          description="Verify your identity using Aadhaar."
          status="Pending"
        />

        <VerificationCard
          icon={<MdPhoneAndroid />}
          title="Mobile Verification"
          description="Confirm your mobile number via OTP."
          status="Pending"
        />

        <VerificationCard
          icon={<MdLocalLibrary />}
          title="Library Verification"
          description="Library details & documents under review."
          status="Pending"
        />
      </div>

      {/* ================= FOOTER CTA ================= */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-indigo-800">
            Almost there 🚀
          </h3>
          <p className="text-sm text-indigo-700">
            Complete verification to unlock bookings, analytics, and earnings.
          </p>
        </div>

        <button
          className="
            bg-indigo-600 hover:bg-indigo-700
            text-white px-6 py-2 rounded-lg
            font-medium transition
          "
        >
          Continue Verification
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

/* ================= SUB COMPONENT ================= */

const VerificationCard = ({ icon, title, description, status }) => {
  return (
    <div className="bg-white rounded-xl border shadow-sm p-6 flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 text-2xl">
          {icon}
        </div>

        <div>
          <h4 className="font-semibold text-gray-800">{title}</h4>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="text-sm font-medium text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full">
          {status}
        </span>

        <button className="text-sm text-indigo-600 hover:underline font-medium">
          Verify Now
        </button>
      </div>
    </div>
  );
};
