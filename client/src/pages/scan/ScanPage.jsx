import { useRef, useState } from 'react';
import ScanResults from './ScanResults.jsx';
import { recognisePrescription } from '../../api/prescriptions.js';

const GUIDE = [
            ["Doctor's signature and stamp", "The prescription with signature and/or stamp of the doctor to be considered valid."],
            ["Clear & well-lit photo", "Take the photo in good lighting without shadows, blur, or folded edges."],
            ["Full page visible", "Include the clinic header, date, medicine names, strengths, and doses."],
            ["Privacy auto-protected", "Patient name, age, address, and phone numbers are automatically masked before processing."]
        ];

export default function ScanPage() {
  const file = useRef(null);
  const [preview, setPreview] = useState(null);
  const [lines, setLines] = useState(null);
  const [gi, setGi] = useState(0);
  const step = (d) => setGi((i) => (i + d + GUIDE.length) % GUIDE.length);
  const sample = async () => { setPreview(null); setLines(await recognisePrescription()); };
  const upload = async (f) => {
    if (!f) return;
    setPreview({ url: URL.createObjectURL(f), name: f.name });
    setLines(await recognisePrescription(f));
  };
  const reset = () => { file.current.value = ''; setPreview(null); setLines(null); };
  return (
<section className="view" id="v-scan">
            <div className="wrap">
                <div className="sc-head">
                    <div>
                        <div className="np-sub">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg> AI Handwriting
                            Recognition • Pharmacist-in-the-Loop
                        </div>
                        <h1>Prescription Scan</h1>
                    </div>
                    <div className="np-filters">
                        <span className="badge-p" style={{padding: '6px 14px', fontSize: '12.5px'}}>✓ PII Auto-Redacted</span>
                        <span className="badge-km" style={{padding: '6px 14px', fontSize: '12.5px'}}>Pharmacist Verified</span>
                    </div>
                </div>

                <div className="rx-shell">
                    <div className="rx-left">
                        <h2>Upload Prescription</h2>
                        <p className="sub">Please upload image of valid prescription from your doctor.</p>
                        <input type="file" id="rx-file" accept="image/jpeg,image/png" hidden ref={file} onChange={(e) => upload(e.target.files[0])} />

                        <div className="rx-tiles" id="rx-drop">
                            <div className="rx-tile" onClick={() => file.current.click()}>
                                <div className="rx-tile-ico">
                                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                                </div>
                                <b>Upload New</b>
                                <small>JPG / PNG photo</small>
                            </div>
                            <div className="rx-tile" onClick={sample}>
                                <div className="rx-tile-ico">
                                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
                                </div>
                                <b>Past Prescription</b>
                                <small>Try a sample</small>
                            </div>
                        </div>

                        {preview && (<div className="rx-preview"><img src={preview.url} alt="Uploaded prescription preview" /><div><span>{preview.name}</span><button type="button" style={{background: 'none', border: 0, color: 'var(--bad)', fontWeight: 600, cursor: 'pointer'}} onClick={reset}>Remove</button></div></div>)}

                        <div className="rx-note">
                            <b>Note:</b> Always upload a clean version of your prescription for getting better result. Patient name, age, address, and phone numbers are auto-masked before processing.
                        </div>
                    </div>

                    <div className="rx-right">
                        <div id="rx-guide" className={lines ? 'hide' : ''}>
                            <h3>Guide for a valid prescription</h3>
                            <div className="rx-paper">
                                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap'}}>
                                    <span style={{fontSize: '10px', fontWeight: '700', letterSpacing: '.05em', color: 'var(--royal)', background: 'var(--soft)', border: '1px solid var(--line)', padding: '3px 9px', borderRadius: '6px'}}>SAMPLE FORMAT • NO REAL DATA</span>
                                    <span style={{display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#047857', background: '#ECFDF5', border: '1px solid #D1FAE5', padding: '3px 9px', borderRadius: '999px', fontWeight: '600'}}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                  PII Auto-Masked
                </span>
                                </div>

                                <div className="rx-paper-top">
                                    <div className="rx-sym">R<sub>x</sub></div>
                                    <div className="rx-lines">
                                        <div><b>Doctor:</b> <span style={{color: '#64748B'}}>Dr. [Prescriber Name]</span></div>
                                        <div><b>Clinic:</b> <span style={{color: '#64748B'}}>[Hospital / Medical Center]</span></div>
                                        <div><b>SLMC Regd. No:</b> <span style={{color: 'var(--royal)', fontWeight: '600'}}>SLMC-XXXX</span> <span style={{fontSize: '9.5px', color: '#94A3B8'}}>(Required)</span></div>
                                        <div><b>Date:</b> <span style={{color: '#64748B'}}>DD / MM / YYYY</span></div>
                                    </div>
                                </div>

                                <div className="rx-pat" style={{background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '10px 12px', marginBottom: '14px'}}>
                                    <div style={{border: '0'}}><b>Patient Name:</b> <span style={{background: '#E2E8F0', color: '#475569', padding: '1px 7px', borderRadius: '4px', fontSize: '9.5px', fontWeight: '600'}}>Redacted</span></div>
                                    <div style={{border: '0'}}><b>Age / Sex:</b> <span style={{background: '#E2E8F0', color: '#475569', padding: '1px 7px', borderRadius: '4px', fontSize: '9.5px', fontWeight: '600'}}>Redacted</span></div>
                                    <div style={{gridColumn: '1/-1', border: '0'}}><b>Contact / Address:</b> <span style={{background: '#E2E8F0', color: '#475569', padding: '1px 7px', borderRadius: '4px', fontSize: '9.5px', fontWeight: '600'}}>Auto-hidden before scan</span></div>
                                </div>

                                <div className="rx-tbl-title">Prescription Details (Illustrative Example)</div>
                                <table className="rx-tbl">
                                    <thead>
                                        <tr>
                                            <th>Medicine</th>
                                            <th>Strength</th>
                                            <th>Dose</th>
                                            <th>Duration</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Paracetamol</td>
                                            <td>500 mg</td>
                                            <td>1-1-1</td>
                                            <td>5 days</td>
                                        </tr>
                                        <tr>
                                            <td>Amoxicillin</td>
                                            <td>500 mg</td>
                                            <td>1-0-1</td>
                                            <td>7 days</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px', borderTop: '1px solid #E2E8F0', paddingTop: '10px', marginTop: '8px'}}>
                                    <div style={{fontSize: '9.5px', color: '#64748B', maxWidth: '62%', lineHeight: '1.45'}}>
                                        <b style={{color: 'var(--navy)'}}>Privacy notice:</b> Patient identifiers are automatically masked before AI extraction and are not stored.
                                    </div>
                                    <div className="rx-sign" style={{marginTop: '0'}}>
                                        <svg viewBox="0 0 100 32" fill="none" stroke="#475569" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M8 22 C18 6, 26 28, 34 12 C40 22, 48 8, 56 20 C66 14, 78 16, 92 14" />
                  </svg> Doctor's signature &amp; stamp
                                    </div>
                                </div>
                            </div>

                            <div className="rx-nav-row">
                                <button type="button" className="rx-arrow" onClick={() => step(-1)} aria-label="Previous tip">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
                                <div className="rx-guide-copy">
                                    <b>{GUIDE[gi][0]}</b>
                                    <p>{GUIDE[gi][1]}</p>
                                </div>
                                <button type="button" className="rx-arrow" onClick={() => step(1)} aria-label="Next tip">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
              </button>
                            </div>
                            <div className="rx-dots">{GUIDE.map((g, i) => <i key={g[0]} className={i === gi ? 'on' : ''} onClick={() => setGi(i)} />)}</div>
                        </div>

                        {lines && <ScanResults lines={lines} onBack={reset} />}
                    </div>
                </div>
            </div>
        </section>
  );
}
