import React from 'react';
import SimpleMap from './SimpleMap';

const InteractiveMap = ({ user }) => {
  // For now, let's use the SimpleMap as it's more reliable
  return <SimpleMap user={user} />;
};

export default InteractiveMap;