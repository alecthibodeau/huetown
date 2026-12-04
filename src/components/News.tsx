import { NavLink } from 'react-router-dom';

/* Constants */
import images from '../constants/images';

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
            Order the 2027 lunar calendar!
          </div>
        </NavLink>
      </div>
    </div>
  );
}

export default News;
