import { useState } from 'react';

export default function SiteHeader({ active }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
<header>
        <nav>
            <a className="logo" href="#home" aria-label="MediFinder home">
                <svg viewBox="0 0 48 48" fill="none">
        <path d="M19 6a3 3 0 0 0-3 3v7H9a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h7v7a3 3 0 0 0 3 3h5.5c-1-3.5 0-8.5 3.5-12 3.5-3.5 8.5-4.5 12-3.5V19a3 3 0 0 0-3-3h-7V9a3 3 0 0 0-3-3z" fill="#1A47B8" />
        <path d="M41.5 25.5C33.5 25.5 26.5 31 25.5 41.5c-.2.8.6 1.4 1.3 1 2-1.3 4.7-2.7 8-3.3 5-.9 7.7-6 7.7-12.7 0-.6-.4-1-1-1z" fill="#2563EB" />
        <path d="M26.5 41.5c3.7-5 8.3-9 14-13.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </svg>
                <b>MediFinder</b>
            </a>
            <div className="links">
                <a href="#home" className={active === "#home" ? "on" : ""}>Home</a>
                <a href="#medicines" className={active === "#medicines" ? "on" : ""}>Find Medicines</a>
                <a href="#pharmacies" className={active === "#pharmacies" ? "on" : ""}>Nearby Pharmacies</a>
                <a href="#scan" className={active === "#scan" ? "on" : ""}>Prescription Scan</a>
                <a href="#portal" className={active === "#portal" ? "on" : ""}>Pharmacy Portal</a>
            </div>
            <div className="acts">
                <a className="signin-link" href="#login">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg> Login
                </a>
                <a className="mf-btn3d" href="#register">
                    <span className="button_top">Sign Up →</span>
                </a>
            </div>
            <button type="button" onClick={() => setOpen(true)} className="menu-btn" aria-label="Open menu">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
        </nav>
    </header>
<div className={`drawer-bg ${open ? 'open' : ''}`} onClick={close}></div>
    <aside className={`drawer ${open ? 'open' : ''}`} aria-label="Mobile Navigation">
        <div className="drawer-head">
            <span className="logo" style={{margin: '0'}}>
      <svg viewBox="0 0 48 48" fill="none" style={{width: '30px', height: '30px'}}>
        <path d="M19 6a3 3 0 0 0-3 3v7H9a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h7v7a3 3 0 0 0 3 3h5.5c-1-3.5 0-8.5 3.5-12 3.5-3.5 8.5-4.5 12-3.5V19a3 3 0 0 0-3-3h-7V9a3 3 0 0 0-3-3z" fill="#1A47B8" />
        <path d="M41.5 25.5C33.5 25.5 26.5 31 25.5 41.5c-.2.8.6 1.4 1.3 1 2-1.3 4.7-2.7 8-3.3 5-.9 7.7-6 7.7-12.7 0-.6-.4-1-1-1z" fill="#2563EB" />
      </svg>
      <b style={{fontSize: '18px'}}>MediFinder</b>
    </span>
            <button type="button" className="drawer-close" onClick={close} aria-label="Close menu">×</button>
        </div>
        <a onClick={close} className={active === "#home" ? "dlink on" : "dlink"} href="#home">Home</a>
        <a onClick={close} className={active === "#medicines" ? "dlink on" : "dlink"} href="#medicines">Find Medicines</a>
        <a onClick={close} className={active === "#pharmacies" ? "dlink on" : "dlink"} href="#pharmacies">Nearby Pharmacies</a>
        <a onClick={close} className={active === "#scan" ? "dlink on" : "dlink"} href="#scan">Prescription Scan</a>
        <a onClick={close} className={active === "#portal" ? "dlink on" : "dlink"} href="#portal">Pharmacy Portal</a>
        <div className="drawer-acts">
            <a onClick={close} className="mf-btn3d outline full" href="#login"><span className="button_top">Login</span></a>
            <a onClick={close} className="mf-btn3d full" href="#register"><span className="button_top">Sign Up →</span></a>
        </div>
    </aside>
    </>
  );
}
