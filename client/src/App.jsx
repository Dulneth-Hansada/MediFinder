import HomePage from './pages/Home/HomePage.jsx';
import SiteHeader from './components/mf/SiteHeader.jsx';
import SiteFooter from './components/mf/SiteFooter.jsx';
import './styles/medifinder.css';

export default function App() {
  return (
    <div className="mf">
      <SiteHeader active="#home" />
      <main>
        <HomePage />
      </main>
      <SiteFooter />
    </div>
  );
}
