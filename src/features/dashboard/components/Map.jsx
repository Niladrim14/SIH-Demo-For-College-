// src/features/dashboard/components/Map.jsx
import React from 'react';

const Map = ({ issues, onMarkerClick }) => {
  // Use a placeholder image for the map due to single-file constraints.
  const imageUrl = "https://placehold.co/1200x800/dbeafe/1e40af?text=Interactive+Map+Placeholder";

  const handleMapClick = (e) => {
    // This is a placeholder for a real map interaction.
    console.log("Map clicked!", e);
  };

  return (
    <div className="relative w-full h-96 md:h-full bg-blue-100 rounded-xl overflow-hidden shadow-inner">
      <img
        src={imageUrl}
        alt="Interactive Map"
        className="w-full h-full object-cover rounded-xl cursor-pointer"
        onClick={handleMapClick}
      />
      <div className="absolute top-4 left-4 p-4 bg-white/80 rounded-lg backdrop-blur-sm">
        <h3 className="text-xl font-bold text-gray-800">Issue Locations</h3>
        <p className="text-sm text-gray-600 mt-1">Click on a card to see its location on the map.</p>
      </div>
    </div>
  );
};

export default Map;
