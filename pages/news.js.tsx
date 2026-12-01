import '../app/globals.css';
import newsData from '../app/assets/news.json';
import Link from 'next/link';
function News() {
  return (
    <div className="page-wrapper">
      <h1>Новости СНТ «Новое Вельяминово»</h1>
      <Link href="/wiki" className="btn-2007">Информационный портал</Link>
      <div className="news-list">
        {newsData.map((item, index) => (
          <div className="news-item" key={index}>
            <span className="news-date">{item.date}</span>
            <div className="news-title">{item.title}</div>
            <p className="news-text">{item.text}</p>
          </div>
        ))}
      </div>
      <Link href="/" className="btn-2007">Главная страница</Link>
    </div>
  );
}

export default News;