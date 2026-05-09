import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StorageService } from '../services/storage';

export default function Preview() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [moduleData, setModuleData] = useState(null);
    const [isFlipped, setIsFlipped] = useState(false);

    useEffect(() => {
        const found = StorageService.getModules().find(m => m.id === id);
        if (found) setModuleData(found);
    }, [id]);

    if (!moduleData) return <div className="empty-state">Загрузка...</div>;

    return (
        <div className="preview-layout">
            <div className="preview-header">
                <button className="btn-back" onClick={() => navigate('/')}>← Назад</button>
                <div className="preview-info">
                    <h2>{moduleData.title}</h2>
                    <span className="topic-badge">{moduleData.topic}</span>
                </div>
            </div>
            
            <div className="flashcard-scene" onClick={() => setIsFlipped(!isFlipped)}>
                <div className={`flashcard ${isFlipped ? 'is-flipped' : ''}`}>
                    <div className="flashcard-face flashcard-front">
                        <span className="face-label">ВОПРОС (Нажми, чтобы перевернуть)</span>
                        <p>{moduleData.question}</p>
                    </div>
                    <div className="flashcard-face flashcard-back">
                        <span className="face-label">ОТВЕТ</span>
                        <p>{moduleData.answer}</p>
                    </div>
                </div>
            </div>

            <div className="learning-controls">
                <button className="btn-danger" onClick={() => {
                    StorageService.updateStatus(moduleData.id, 'repeat');
                    navigate('/');
                }}>Не помню</button>
                <button className="btn-primary" onClick={() => {
                    StorageService.updateStatus(moduleData.id, 'learned');
                    navigate('/');
                }}>Знаю отлично</button>
            </div>
        </div>
    );
}