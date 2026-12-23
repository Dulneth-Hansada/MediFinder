export default function SiteFooter() {
  return (
<footer className="site-foot">
        <div className="foot-in">
            <div className="foot-brand">
                <b>
        <svg viewBox="0 0 48 48" fill="none" style={{width: '26px', height: '26px'}}>
          <path d="M19 6a3 3 0 0 0-3 3v7H9a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h7v7a3 3 0 0 0 3 3h5.5c-1-3.5 0-8.5 3.5-12 3.5-3.5 8.5-4.5 12-3.5V19a3 3 0 0 0-3-3h-7V9a3 3 0 0 0-3-3z" fill="#FFFFFF" />
          <path d="M41.5 25.5C33.5 25.5 26.5 31 25.5 41.5c-.2.8.6 1.4 1.3 1 2-1.3 4.7-2.7 8-3.3 5-.9 7.7-6 7.7-12.7 0-.6-.4-1-1-1z" fill="#60A5FA" />
        </svg>
        MediFinder
      </b>
                <p>Smart medicine discovery and nearby pharmacy price comparison platform for Sri Lanka. Information only — always consult a qualified pharmacist or doctor.</p>
            </div>
            <div className="foot-col">
                <h4>Platform</h4>
                <a href="#home">Home</a>
                <a href="#medicines">Find Medicines</a>
                <a href="#pharmacies">Nearby Pharmacies</a>
                <a href="#scan">Prescription Scan</a>
            </div>
            <div className="foot-col">
                <h4>Account &amp; Partners</h4>
                <a href="#login">Login</a>
                <a href="#register">Sign Up</a>
                <a href="#portal">Pharmacy Portal</a>
            </div>
            <div className="foot-col">
                <h4>Legal &amp; Support</h4>
                <a href="#home">Privacy Policy</a>
                <a href="#home">Terms of Use</a>
                <a href="#home">Help Center</a>
                <a href="mailto:support@medifinder.lk">support@medifinder.lk</a>
            </div>
        </div>
        <div className="foot-bot">
            <span>© 2026 MediFinder. All rights reserved.</span>
            <span>Informational purposes only · Always consult a qualified pharmacist or doctor.</span>
        </div>
    </footer>
  );
}
