import React from 'react'

const Booking_confirmation_page = ({ booking }) => {
  const data = booking ?? {
    customerName: 'John Doe',
    phone: '+1 234 567 890',
    vehicleNumber: 'KA-01-AB-1234',
    serviceType: 'Oil Change',
    date: '2025-12-28',
    timeSlot: '10:00 AM - 11:00 AM',
    status: 'Pending Approval',
  }

  const goHome = () => (window.location.href = '/')
  const bookAnother = () => (window.location.href = '/book')

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    background: '#f7fafc',
    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
  }

  const cardStyle = {
    width: '100%',
    maxWidth: '760px',
    background: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 6px 18px rgba(15,23,42,0.08)',
    padding: '28px',
  }

  const headerStyle = { display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '8px' }
  const successCircle = {
    width: '56px',
    height: '56px',
    borderRadius: '999px',
    background: '#ecfdf5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  const headingStyle = { fontSize: '20px', fontWeight: 700, margin: 0, color: '#0f172a' }
  const msgStyle = { margin: 0, color: '#475569', fontSize: '14px' }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '12px 24px',
    marginTop: '20px',
  }

  const labelStyle = { color: '#64748b', fontSize: '13px', marginBottom: '6px' }
  const valueStyle = { color: '#0f172a', fontWeight: 600 }

  const badgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: '#FFFBEB',
    color: '#92400E',
    padding: '8px 12px',
    borderRadius: '999px',
    fontWeight: 600,
    fontSize: '13px',
  }

  const actionsStyle = { display: 'flex', gap: '12px', marginTop: '22px', flexWrap: 'wrap' }
  const primaryBtn = {
    background: '#0ea5a4',
    color: '#fff',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
  }
  const secondaryBtn = {
    background: '#eef2ff',
    color: '#3730a3',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <div style={successCircle} aria-hidden>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h2 style={headingStyle}>Booking Confirmed Successfully!</h2>
            <p style={msgStyle}>Thank you for booking with us. Our team will contact you shortly.</p>
          </div>
        </div>

        <div style={{ marginTop: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0, fontSize: '15px', color: '#0f172a' }}>Booking Details</h3>
            <div>
              <span style={badgeStyle}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8v4" stroke="#92400E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 16h.01" stroke="#92400E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Pending Approval
              </span>
            </div>
          </div>

          <div style={{ marginTop: '12px', color: '#475569', fontSize: '13px' }}>(Status will be updated after admin confirmation)</div>

          <div style={gridStyle}>
            <div>
              <div style={labelStyle}>Customer Name</div>
              <div style={valueStyle}>{data.customerName}</div>
            </div>

            <div>
              <div style={labelStyle}>Phone Number</div>
              <div style={valueStyle}>{data.phone}</div>
            </div>

            <div>
              <div style={labelStyle}>Vehicle Number</div>
              <div style={valueStyle}>{data.vehicleNumber}</div>
            </div>

            <div>
              <div style={labelStyle}>Service Type</div>
              <div style={valueStyle}>{data.serviceType}</div>
            </div>

            <div>
              <div style={labelStyle}>Date</div>
              <div style={valueStyle}>{data.date}</div>
            </div>

            <div>
              <div style={labelStyle}>Time Slot</div>
              <div style={valueStyle}>{data.timeSlot}</div>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <div style={labelStyle}>Status</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={badgeStyle}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 8v4" stroke="#92400E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 16h.01" stroke="#92400E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {data.status}
                </div>
                <div style={{ color: '#64748b', fontSize: '13px' }}>(Status will be updated after admin confirmation)</div>
              </div>
            </div>
          </div>

          <div style={actionsStyle}>
            <button style={primaryBtn} onClick={goHome}>Go to Home</button>
            <button style={secondaryBtn} onClick={bookAnother}>Book Another Service</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Booking_confirmation_page