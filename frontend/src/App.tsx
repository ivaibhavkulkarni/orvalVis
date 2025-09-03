import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import TechnicianUpload from './pages/TechnicianUpload';
import DentistViewer from './pages/DentistViewer';
import Header from './components/Header';


function App() {
return (
<BrowserRouter>
<Header />
<Routes>
<Route path="/" element={<LoginPage />} />
<Route path="/upload" element={<TechnicianUpload />} />
<Route path="/viewer" element={<DentistViewer />} />
</Routes>
</BrowserRouter>
);
}


export default App;