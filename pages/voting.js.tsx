import { useState, useEffect } from 'react';
import '../app/globalsblock.css';
import Link from 'next/link';

function Datafile() {
    // Создаем переменную состояния для числа
    const [idrandom, setIdrandom] = useState<number | string>('Загрузка...');

    // Запрашиваем число при загрузке страницы
    useEffect(() => {
        async function getRandom() {
            try {
                const response = await fetch('/random.js', { cache: 'no-store' });
                const data = await response.json();
                setIdrandom(data.number); // Записываем полученное число
            } catch (error) {
                console.error('Ошибка получения числа:', error);
                setIdrandom('Ошибка');
            }
        }

        getRandom();
    }, []); // Пустой массив означает, что запрос выполнится 1 раз при открытии страницы

    return (
        <div className="page-wrapper">
            <h1>Голосование</h1>
            <div className="glass-panel">
                <p>
                    <span className="highlight">Аутентификация</span> На данный момент голосование не идёт
                </p>
            </div>
            <div className="copyable" suppressHydrationWarning>
                {idrandom}
            </div>
            <div className="glass-panel">
                <h1>Аутентификация</h1>

                <form action="/login.js" method="post">
                    <label htmlFor="username">Номер участка:</label>
                    <input type="text" id="username" name="username" placeholder="Введите логин" />

                    <label htmlFor="password">Пароль:</label>
                    <input type="password" id="password" name="password" placeholder="Введите пароль" />

                    <button type="submit" className="btn-2007">Войти</button>
                </form>
            </div>
            <Link href="/" className="btn-2007">Главная страница</Link>
        </div>
    );
}

export default Datafile;
