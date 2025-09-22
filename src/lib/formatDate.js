// src/lib/formatDate.js
// Utility function to convert a Firestore timestamp to a readable date string.
const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A';
  const date = timestamp.toDate();
  return date.toLocaleString();
};

export default formatDate;
