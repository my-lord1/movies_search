import React from 'react';

const LoadingCards = ({ count = 10 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="bg-[#354F52] rounded-xl overflow-hidden animate-pulse">
          <div className="aspect-[2/3] bg-[#2F3E46]"></div>
          <div className="p-4 space-y-3">
            <div className="h-5 bg-[#2F3E46] rounded w-3/4"></div>
            <div className="h-4 bg-[#2F3E46] rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </>
  );
};

export default LoadingCards;
