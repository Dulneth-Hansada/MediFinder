// Field names follow recognition_results.lines in the database schema.
export default function ScanResults({ lines, onBack }) {
  const flagged = lines.filter((l) => l.isUncertain);
  return (
    <div className="sc-results">
      <div className="sc-res-head"><h3>Recognised Medicines</h3><span className="b ok">{lines.length} lines detected</span></div>
      {lines.map((l) => {
        const pct = Math.round(l.confidenceScore * 100);
        const tone = l.isUncertain ? 'warn' : 'ok';
        return (
          <div key={l.lineNo} className={l.isUncertain ? 'sc-item flag' : 'sc-item'}>
            <div className="sc-item-top"><span className="sc-med">{l.recognizedText}</span><span className={`b ${tone}`}>{l.isUncertain ? 'Pharmacist check' : 'High confidence'}</span></div>
            <div className="sc-bar-wrap"><span>Confidence</span><div className="sc-bar"><i className={tone} style={{ width: `${pct}%` }} /></div><b>{pct}%</b></div>
          </div>
        );
      })}
      {flagged.length > 0 && (
        <div className="sc-alert">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{flexShrink: '0', marginTop: '1px'}}><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
          <div><b>Safety alert:</b> Line {flagged.map((l) => l.lineNo).join(', ')} is unclear. A pharmacist must confirm it before you act on it. This is a warning, not medical advice.</div>
        </div>
      )}
      <div className="sc-res-foot">
        <button type="button" className="btn line sm" onClick={onBack}>← View Guide</button>
        <button type="button" className="btn line sm" onClick={() => window.alert('Sent to pharmacist for review (sample)')}>Request Pharmacist Review</button>
        <button type="button" className="btn sm" onClick={() => { window.location.hash = 'medicines'; }}>Compare Prices →</button>
      </div>
    </div>
  );
}
