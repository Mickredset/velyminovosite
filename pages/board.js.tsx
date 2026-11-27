import '../app/globalsblock.css';
import Link from 'next/link';
function Board() {
  return (
    <div className="container">
        <div className="glass-panel">
            <p>
                <span className="highlight">Доска</span> Вельяминовская усадьба. Вы можете ввести любое имя
            </p>
        </div>
      
      <div className="board-container">
        <iframe
          src="https://boards.yandex.ru/whiteboard/?hash=66645694267444716e420baba3264410"
          width="100%"
          height="800px"
          frameBorder="0"
          allow="clipboard-write"
          title="Board"
        />
      </div>
      <Link href="/news.js" className="btn-2007">Назад</Link>
    </div>
  );
}

export default Board;