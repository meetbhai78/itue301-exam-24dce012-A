const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#9333ea',
  delivered: '#16a34a',
  cancelled: '#64748b',
};

const STEPS = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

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
  const currentStep = STEPS.indexOf(status);

  return (
    <div className="parcel-card fade-in">
      <div className="parcel-card-header">
        <span className="tracking-id">{trackingId}</span>
        <span className="pill" style={{ backgroundColor: badgeColor }}>
          {status}
        </span>
      </div>

      {/* Visual shipment progress bar */}
      <div className="stepper" title={`Status: ${status}`}>
        {STEPS.map((step, idx) => {
          const isFilled = status !== 'cancelled' && currentStep >= idx;
          return (
            <div
              key={step}
              className="step-bar"
              style={{
                backgroundColor:
                  status === 'cancelled'
                    ? '#e2e8f0'
                    : isFilled
                      ? badgeColor
                      : '#e2e8f0',
              }}
            />
          );
        })}
      </div>
      <div className="step-labels">
        <span>Booked</span>
        <span>Transit</span>
        <span>Out</span>
        <span>Delivered</span>
      </div>

      <div className="parcel-details">
        <div className="detail-item">
          <span className="detail-label">Destination</span>
          <span className="detail-value">{destinationCity}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Weight</span>
          <span className="detail-value">{weightKg} kg</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Service</span>
          <span
            className="detail-value"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <span style={{ textTransform: 'capitalize' }}>{serviceType}</span>
            {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          </span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Charge</span>
          <span className="detail-value" style={{ color: '#38bdf8', fontSize: '1.08rem' }}>
            ₹{charge}
          </span>
        </div>
      </div>

      {status === 'booked' && (
        <div className="parcel-card-footer">
          <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>
            Awaiting hub dispatch
          </span>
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
