import '../app/globals.css';
function Velyminovo() {
    return (
        <div className="page-wrapper">
            <div className="copyable">
                На данный момент голосование не идёт
            </div>
            <div className="glass-panel">
                <h1>Аутентификация</h1>
                <form action="/start.js" method="post">
                    <label htmlFor="username">Номер участка</label>
                    <input type="text" id="username" name="code" placeholder="Введите номер вашего участка" />
                    <button type="submit" className="btn-2007">Посмотреть информацию о участке</button>
                </form>
            </div>
        </div>
    );
}

export default Velyminovo;