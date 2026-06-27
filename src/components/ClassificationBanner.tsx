export default function ClassificationBanner() {
  const style = {
    background: '#9b1c1c',
    color: '#fff',
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    letterSpacing: '0.4em',
    textAlign: 'center' as const,
    padding: '5px 0',
    userSelect: 'none' as const,
  }

  return (
    <>
      <div
        data-classification-banner
        style={{ ...style, position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50 }}
      >
        UNCLASSIFIED // FOR OFFICIAL USE ONLY
      </div>
      <div
        data-classification-banner
        style={{ ...style, position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50 }}
      >
        UNCLASSIFIED // FOR OFFICIAL USE ONLY
      </div>
    </>
  )
}
