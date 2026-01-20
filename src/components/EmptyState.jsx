// ============================================
// src/components/EmptyState.jsx
// ============================================
import React from 'react';
import { Heart, Film } from 'lucide-react';

const EmptyState = ({ type = 'favorites' }) => {
  if (type === 'favorites') {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Heart size={64} className="text-[#84A98C] opacity-50 mb-4" />
        <h3 className="text-2xl font-bold text-[#CAD2C5] mb-2">No Favorites Yet</h3>
        <p className="text-[#84A98C] text-center">
          Start adding movies you love by clicking the heart icon! ❤️
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <Film size={64} className="text-[#84A98C] opacity-50 mb-4" />
      <h3 className="text-2xl font-bold text-[#CAD2C5] mb-2">No Results Found</h3>
      <p className="text-[#84A98C] text-center">
        Try searching with different keywords
      </p>
    </div>
  );
};

export default EmptyState;