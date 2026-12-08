const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#9333ea',
  delivered: '#16a34a',
  cancelled: '#64748b',
};

const ParcelCard = ({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) => {
  const badgeColor = STATUS_COLORS[status] || '#64748b';

  return (
    <div className="parcel-card">
      <div className="parcel-card-header">
        <span className="tracking-id">{trackingId}</span>
        <span className="pill" style={{ backgroundColor: badgeColor }}>
          {status}
        </span>
      </div>

      <div className="parcel-details">
        <div>
          <strong>Destination:</strong> {destinationCity}
        </div>
        <div>
          <strong>Weight:</strong> {weightKg} kg
        </div>
        <div>
          <strong>Service:</strong> {serviceType}{' '}
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
        </div>
        <div>
          <strong>Charge:</strong> ₹{charge}
        </div>
      </div>

      {status === 'booked' && (
        <div>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default ParcelCard;
