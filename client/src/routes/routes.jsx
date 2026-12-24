import HomePage from '../pages/Home/HomePage.jsx';
import FindMedicines from '../pages/FindMedicines.jsx';
import NearbyPharmacies from '../pages/NearbyPharmacies.jsx';

export const routes = [
  { path: '#home', element: <HomePage /> },
  { path: '#medicines', element: <FindMedicines /> },
  { path: '#pharmacies', element: <NearbyPharmacies /> },
];