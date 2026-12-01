import Link from 'next/link';
import '../../app/globals.css';
function home_wiki() {
    return(
        <div>
            <h1>Главная страница Вельяминово Wiki</h1>
            <Link href="/wiki/velyminovo_from" className="btn-2007">Станция Вельяминово</Link>
        </div>
    )
}

export default home_wiki;