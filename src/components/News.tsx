import { NavLink } from 'react-router-dom';

/* Styles */
import '../styles/news.scss';

function News(): JSX.Element {
  const isWithImage: boolean = false;
  const navLinkText: string = '/shop/lunar-calendars/hecates-reverie';

  return (
    <div className={`news ${isWithImage ? 'with-image' : ''}`}>
      {
        isWithImage
        ? <img className="news-image" src="???" />
        : null
      }
      <div className="news-text-wrapper">
        <NavLink to={navLinkText}>
          <div className="news-text-border-animation">
            The 2027 lunar calendar is available to order.
          </div>
        </NavLink>
      </div>
    </div>
  );
}

export default News;
