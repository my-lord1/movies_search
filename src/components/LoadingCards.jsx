// ============================================
// src/components/LoadingCards.jsx
// ============================================
import React from 'react';

const LoadingCards = ({ count = 30 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="bg-[#354F52] rounded-lg overflow-hidden animate-pulse">
          <div className="aspect-[2/3] bg-[#2F3E46]"></div>
          <div className="p-3 space-y-2">
            <div className="h-4 bg-[#2F3E46] rounded w-3/4"></div>
            <div className="h-3 bg-[#2F3E46] rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </>
  );
};

export default LoadingCards;

