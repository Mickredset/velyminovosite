import '../app/globalsblock.css';
import Link from 'next/link';

function Datafile() {
    const idrandom : number = Math.floor(Math.random() * 225) + 1;
    return (
        <div className="page-wrapper">
            <h1>Голосование</h1>
            <div className="glass-panel">
                <p>
                    <span className="highlight">Аутентификация</span> На данный момент голосование не идёт
                </p>
            </div>
            <div className="copyable"suppressHydrationWarning>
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