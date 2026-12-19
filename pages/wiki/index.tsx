import Link from 'next/link';
import '../../app/globals.css';
function home_wiki() {
    return (
    <div className="page-wrapper">
        <h1>Главная страница Вельяминово Wiki</h1>
        https://www.desmos.com/calculator/5ug5rswygh

        <div className="glass-panel">
            <p>
                <strong>СНТ «Новое Вельяминово»</strong> — садоводческое некоммерческое товарищество,
                расположенное рядом с территорией Вельяминово. На этой странице можно разместить
                описание товарищества, его расположение, подъезды, инфраструктуру и другую полезную информацию.
            </p>

            <p>
                Также здесь можно собрать сведения о соседних СНТ, ближайших населённых пунктах
                и важных ориентирах, включая станцию Вельяминово.
            </p>
        </div>

        <div className="news-list">
            <div className="news-item">
                <span className="news-date">голосование</span>
                <div className="news-title">СНТ «Новое Вельяминово»</div>
                <p className="news-text">
                    Голосование сейчас не идёт
                </p>
                <Link href="/voting.js" className="btn-2007">Голосование</Link>
                <Link href="/wiki/SntParisCommune" className="btn-2007">СНТ Парижская Комунна</Link>
            </div>

            <div className="news-item">
                <span className="news-date">Соседние территории</span>
                <div className="news-title">Что находится рядом</div>
                <p className="news-text">
                    СНТ Парижская Комунна

                </p>
            </div>
        </div>

        <Link href="/wiki/velyminovo_from" className="btn-2007">
            Станция Вельяминово
        </Link>
        <Link href="/wiki/cellar" className="btn-2007">
            Погреб. Как установить
        </Link>
        <Link href="/wiki/code" className="btn-2007">
            Проверка участка
        </Link>
        <Link href="/wiki/server" className="btn-2007">
            Свой сервер
        </Link>
    </div>
);
}

export default home_wiki;