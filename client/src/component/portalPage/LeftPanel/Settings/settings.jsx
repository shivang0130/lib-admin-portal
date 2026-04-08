//client/src/component/portalPage/LeftPanel/Settings/settings.jsx

const SettingLeftPanel = () => {
    return (
        <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">
                Settings
            </h3>

            <ul className="space-y-2 text-sm text-gray-700">

                <li className="p-2 rounded hover:bg-gray-100 cursor-pointer">
                    <div className="font-medium">
                        Role Master
                    </div>
                    <div className="text-xs text-gray-500">
                        Add roles
                    </div>
                </li>

            </ul>
        </div>
    );
};

export default SettingLeftPanel;