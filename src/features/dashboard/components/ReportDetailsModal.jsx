// src/features/dashboard/components/ReportDetailsModal.jsx
import React from 'react';
import StatusBadge from '../../../components/common/StatusBadge.jsx';

const ReportDetailsModal = ({ report, onClose, onUpdateStatus }) => {
  if (!report) return null;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-gray-800">{report.title || 'Report Details'}</h2>
      <div className="mt-4 flex flex-col md:flex-row items-start gap-6">
        <div className="w-full md:w-1/2 rounded-lg overflow-hidden shadow-lg">
          {report.photoUrl ? (
            <img
              src={report.photoUrl}
              alt="Issue Photo"
              className="w-full h-auto object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://placehold.co/400x300/e2e8f0/64748b?text=No+Image`;
              }}
            />
          ) : (
            <div className="flex items-center justify-center w-full h-64 bg-gray-200 text-gray-500 text-center rounded-lg">
              No Image Available
            </div>
          )}
        </div>
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Description</h3>
            <p className="text-gray-600 mt-1">{report.description || 'N/A'}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Location</h3>
            <p className="text-gray-600 mt-1">
              Latitude: {report.location ? report.location.latitude.toFixed(6) : 'N/A'}
            </p>
            <p className="text-gray-600">
              Longitude: {report.location ? report.location.longitude.toFixed(6) : 'N/A'}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Status</h3>
            <div className="flex items-center gap-2 mt-1">
              <StatusBadge status={report.status} />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Change Status</h3>
            <div className="flex gap-2 mt-2">
              <button
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow-sm hover:bg-yellow-600 transition-colors"
                onClick={() => onUpdateStatus('In Progress')}
              >
                In Progress
              </button>
              <button
                className="px-4 py-2 bg-green-500 text-white rounded-lg shadow-sm hover:bg-green-600 transition-colors"
                onClick={() => onUpdateStatus('Resolved')}
              >
                Resolved
              </button>
              <button
                className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-sm hover:bg-red-600 transition-colors"
                onClick={() => onUpdateStatus('New')}
              >
                New
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailsModal;
