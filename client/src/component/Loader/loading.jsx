import React from "react";

const LoadingScreen = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      {/* Logo Placeholder */}
      <div className="w-14 h-14 rounded-full bg-gray-200 animate-pulse mb-6"></div>

      {/* Title Lines */}
      <div className="w-40 h-4 bg-gray-200 rounded-md animate-pulse mb-3"></div>
      <div className="w-28 h-4 bg-gray-200 rounded-md animate-pulse mb-8"></div>

      {/* Card Skeleton */}
      <div className="w-[90%] max-w-md p-6 rounded-xl shadow-md border border-gray-100">
        <div className="space-y-5">
          <div className="w-full h-4 bg-gray-200 rounded-md animate-pulse"></div>
          <div className="w-3/4 h-4 bg-gray-200 rounded-md animate-pulse"></div>
          <div className="w-1/2 h-4 bg-gray-200 rounded-md animate-pulse"></div>

          <div className="w-full h-12 bg-gray-200 rounded-lg animate-pulse mt-5"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
