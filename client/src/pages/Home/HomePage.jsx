export default function HomePage() {
  const search = (e) => {
    e.preventDefault();
    window.location.hash = 'medicines';
  };
  return (
<section className="view" id="v-home">
            <div className="hero-band">
                <div className="hero-split">
                    <div className="hero-left">
                        <div className="hero-badge">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.1 14.3L6.6 12l1.4-1.4 2.9 2.9 5.5-5.5 1.4 1.4z" /></svg> Smart Medicine Discovery
                        </div>
                        <h1>FIND YOUR MEDICINES &amp; NEARBY PHARMACIES <span>EASILY</span></h1>
                        <div className="hero-pill">Recorded Price Comparison &amp; Safe Prescription Scan</div>
                        <p className="lead">Search medicines, compare prices, and find trusted pharmacies near you — all in one place across Sri Lanka.</p>
                        <form onSubmit={search} className="search">
                            <svg className="sico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
                            <input id="hq" placeholder="Search for medicine name or generic... (e.g. Paracetamol)" aria-label="Search medicines" />
                            <button className="btn">Search →</button>
                        </form>
                        <div className="hero-trust">
                            <span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.1 14.3L6.6 12l1.4-1.4 2.9 2.9 5.5-5.5 1.4 1.4z" /></svg>Trusted Information</span>
                            <span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01z" /></svg>Live Recorded Prices</span>
                            <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>Island-Wide Coverage</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="wrap">
                <div className="sec-title">
                    <h2>Everything you need for better health — in one place.</h2>
                    <p>Search medicines, compare prices, upload prescriptions, and find nearby pharmacies instantly.</p>
                </div>
                <div className="feat">
                    <a className="card" href="#scan">
                        <div className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg></div>
                        <h3>Upload Prescription</h3>
                        <p>Instant scan with unclear names flagged for pharmacist check.</p>
                    </a>
                    <a className="card" href="#medicines">
                        <div className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg></div>
                        <h3>Find Medicines</h3>
                        <p>Compare generic and brand prices across pharmacies.</p>
                    </a>
                    <a className="card" href="#pharmacies">
                        <div className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></svg></div>
                        <h3>Explore Nearby Pharmacies</h3>
                        <p>Locate trusted pharmacies near you on an interactive map.</p>
                    </a>
                    <a className="card" href="#portal">
                        <div className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16" /></svg></div>
                        <h3>Pharmacy Portal</h3>
                        <p>Keep your pharmacy stock and prices up to date.</p>
                    </a>
                </div>
                <div className="band">
                    <div className="item"><b>100K+</b><span>Happy Users</span></div>
                    <div className="item"><b>500+</b><span>Pharmacies</span></div>
                    <div className="item"><b>99%</b><span>Trusted Information</span></div>
                    <div className="item slogan"><b>HEALTHY COMMUNITY,<br />STRONGER SRI LANKA</b></div>
                </div>
            </div>
        </section>
  );
}
