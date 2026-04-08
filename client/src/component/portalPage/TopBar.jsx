// client/src/component/portalPage/TopBar.jsx

import { useSelector } from "react-redux";
import { FiBell } from "react-icons/fi";

const TopBar = () => {
  const { user } = useSelector((state) => state.auth);

  const userName = user?.name || "Admin";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <header className="h-16 bg-white/80 backdrop-blur flex items-center justify-end px-4 sm:px-6">
      <div className="flex items-center gap-6">
        
        {/* Notification */}
        <button className="relative text-slate-500 hover:text-slate-800 transition">
          <FiBell size={20} />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-rose-500 rounded-full" />
        </button>

        {/* User */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="hidden sm:block text-right leading-tight">
            <div className="text-sm font-medium text-slate-800">
              {userName}
            </div>
            <div className="text-xs text-slate-400">
              Administrator
            </div>
          </div>

          <div className="h-9 w-9 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-semibold shadow-sm">
            {userInitial}
          </div>
        </div>

      </div>
    </header>
  );
};

export default TopBar;
