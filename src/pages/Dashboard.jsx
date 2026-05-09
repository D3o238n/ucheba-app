import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/storage';

export default function Dashboard() {
    const [modules, setModules] = useState([]);
    const navigate = useNavigate();

    const loadData = () => setModules(StorageService.getModules());

    useEffect(() => { loadData(); }, []);

    const handleLogout = () => {
        StorageService.logout();
        navigate('/auth');
    };

    const handleDelete = (id) => {
        if (window.confirm('Точно удалить эту карточку?')) {
            StorageService.deleteModule(id);
            loadData();
        }
    };

    const groupedModules = modules.reduce((acc, mod) => {
        if (!acc[mod.topic]) acc[mod.topic] = [];
        acc[mod.topic].push(mod);
        return acc;
    }, {});

    return (
        <div className="dashboard">
            <header className="top-header">
                <h1>Ucheba: Мои материалы</h1>
                <button className="btn-secondary" onClick={handleLogout}>Выйти</button>
            </header>
            
            <button className="btn-create" onClick={() => navigate('/editor')}>
                + Создать новую карточку
            </button>

            <main>
                {Object.keys(groupedModules).length === 0 ? (
                    <div className="empty-state">Материалов пока нет. Создайте первую карточку!</div>
                ) : (
                    Object.keys(groupedModules).map(topic => (
                        <div key={topic} className="topic-group">
                            <h2 className="topic-title">{topic}</h2>
                            <div className="modules-grid">
                                {groupedModules[topic].map(mod => (
                                    <div key={mod.id} className="module-card">
                                        <h3>{mod.title}</h3>
                                        {mod.status === 'learned' && <span style={{color: '#10b981', fontSize: '12px'}}>✓ Изучено</span>}
                                        {mod.status === 'repeat' && <span style={{color: '#ef4444', fontSize: '12px'}}>↻ Нужно повторить</span>}
                                        <p><strong>Вопрос:</strong> {mod.question}</p>
                                        <div className="card-actions">
                                            <button className="btn-primary" onClick={() => navigate(`/preview/${mod.id}`)}>Учить</button>
                                            <button className="btn-secondary" onClick={() => navigate(`/editor/${mod.id}`)}>Ред.</button>
                                            <button className="btn-danger" onClick={() => handleDelete(mod.id)}>Удалить</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </main>
        </div>
    );
}