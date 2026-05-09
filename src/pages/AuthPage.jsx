import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/storage';

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            if (StorageService.login(username, password)) navigate('/');
            else alert('Неверный логин или пароль');
        } else {
            if (StorageService.register(username, password)) {
                StorageService.login(username, password);
                navigate('/');
            } else alert('Пользователь уже существует');
        }
    };

    return (
        <div className="auth-container">
            <h2>{isLogin ? 'Вход в систему' : 'Регистрация'}</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Логин" value={username} onChange={e => setUsername(e.target.value)} required />
                <input type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="submit">{isLogin ? 'Войти' : 'Зарегистрироваться'}</button>
            </form>
            <button onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Нет аккаунта? Создать' : 'Уже есть аккаунт? Войти'}
            </button>
        </div>
    );
}