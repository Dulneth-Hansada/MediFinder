import Navbar from './components/Navbar.jsx';
import HomePage from './pages/Home/HomePage.jsx';

export default function App() {
  return (
    <>
      <Navbar active="Home" />
      <main>
        <HomePage />
      </main>
    </>
  );
}
