import React from 'react';

export default function FailureView({ onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center max-w-sm mx-auto">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
        alt="failure view"
        className="w-48 h-auto mb-6 opacity-90"
      />
      <h3 className="text-lg font-semibold text-zinc-900 mb-2 font-sans">
        Something went wrong. Please try again
      </h3>
      <p className="text-sm text-zinc-500 mb-6 px-4">
        We are having trouble loading this page. Please check your connection and try again.
      </p>
      <button
        type="button"
        id="retry-btn"
        onClick={onRetry}
        className="px-6 py-2 bg-[#405DE6] hover:bg-[#354fbc] active:bg-[#2b419c] text-white font-semibold text-sm rounded-md transition-colors"
      >
        Retry
      </button>
    </div>
  );
}
