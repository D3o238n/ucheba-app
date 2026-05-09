import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StorageService } from './services/storage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Preview from './pages/Preview';
import './App.css';

const ProtectedRoute = ({ children }) => {
    const user = StorageService.getCurrentUser();
    return user ? children : <Navigate to="/auth" />;
};

function App() {
    return (
        <Router>
            <div className="app-container">
                <Routes>
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/editor" element={<ProtectedRoute><Editor /></ProtectedRoute>} />
                    <Route path="/editor/:id" element={<ProtectedRoute><Editor /></ProtectedRoute>} />
                    <Route path="/preview/:id" element={<ProtectedRoute><Preview /></ProtectedRoute>} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;