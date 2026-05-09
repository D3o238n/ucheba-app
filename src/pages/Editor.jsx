import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { StorageService } from '../services/storage';

export default function Editor() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [title, setTitle] = useState('');
    const [topic, setTopic] = useState('');
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');

    useEffect(() => {
        if (id) {
            const mod = StorageService.getModules().find(m => m.id === id);
            if (mod) {
                setTitle(mod.title); setTopic(mod.topic);
                setQuestion(mod.question); setAnswer(mod.answer);
            }
        }
    }, [id]);

    const handleSave = (e) => {
        e.preventDefault();
        if (id) {
            StorageService.updateModule(id, { title, topic, question, answer });
        } else {
            StorageService.saveModule({ title, topic, question, answer });
        }
        navigate('/');
    };

    return (
        <div className="editor-container">
            <button className="btn-back" onClick={() => navigate('/')}>← Назад</button>
            <h2>{id ? 'Редактирование' : 'Создание карточки'}</h2>
            <form className="form-box" onSubmit={handleSave}>
                <input type="text" placeholder="Название (например: Основы JS)" value={title} onChange={e => setTitle(e.target.value)} required />
                <input type="text" placeholder="Тема (для группировки)" value={topic} onChange={e => setTopic(e.target.value)} required />
                <textarea placeholder="Вопрос (лицевая сторона)" value={question} onChange={e => setQuestion(e.target.value)} required rows="3" />
                <textarea placeholder="Ответ (обратная сторона)" value={answer} onChange={e => setAnswer(e.target.value)} required rows="5" />
                <div className="form-actions">
                    <button type="button" className="btn-secondary" onClick={() => navigate('/')}>Отмена</button>
                    <button type="submit" className="btn-primary">Сохранить</button>
                </div>
            </form>
        </div>
    );
}