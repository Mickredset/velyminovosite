import '../app/globals.css';
import newsData from '../app/assets/news.json';
function Newsjson() {
  return <pre>{JSON.stringify(newsData, null, 2)}</pre>;
}

export default Newsjson;