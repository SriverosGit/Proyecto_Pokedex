import {Routes, Route} from 'react-router-dom';
import Characters from './pages/characters/characters';
import NavBar from './components/navbar/navbar';

export default function AppRoutes() {
    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/" element={<Characters />} />
                <Route path="/characters" element={<Characters />} />
                <Route path="/about" element={<h1 style={{marginTop: '100px', textAlign: 'center'}}>About Page</h1>} />
                <Route path="/contact" element={<h1 style={{marginTop: '100px', textAlign: 'center'}}>Contact Page</h1>} />
            </Routes>
        </>
    );
}