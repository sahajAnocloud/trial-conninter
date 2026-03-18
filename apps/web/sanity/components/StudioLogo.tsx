export function StudioLogo() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '0 8px',
    }}>
      <img
        src="/logo.png"  
        // use your actual logo path from /public
        alt="Conninter"
        style={{ height: '28px', width: 'auto' }}
      />
      <span style={{
        fontWeight: 700,
        fontSize: '14px',
        color: 'white',
        letterSpacing: '0.02em',
      }}>
        CMS
      </span>
    </div>
  )
}
