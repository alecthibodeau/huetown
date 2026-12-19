import { useEffect } from 'react';
import { NavigateFunction, useNavigate } from 'react-router-dom';

/* Components */
import Item from './Item';
import News from './News';

/* Interfaces */
import ItemProps from '../interfaces/ItemProps';

/* Constants */
import items from '../constants/items';
import routes from '../constants/routes';
import MoonSpan from './MoonSpan';

function Home(props: { isShopActive: boolean }): JSX.Element {
  const featured: ItemProps = items.lunarCalendar2027;
  const isFeatured: boolean = true;
  const isNewsInHome: boolean = true;
  const isRedirectToMoonSpace: boolean = false;

  const navigate: NavigateFunction = useNavigate();

  useEffect(() => {
    if (isRedirectToMoonSpace) navigate(`/${routes.moonSpace}`);
  }, [navigate]);

  function renderHomeWithActiveShop(): JSX.Element {
    return (
      <>
        {
          isFeatured ?
          <Item
            id={featured.id}
            category={featured.category}
            title={featured.title}
            subtitle={featured.subtitle}
            featureImage={featured.featureImage}
            info={featured.info}
            price={featured.price}
            printEdition={featured.printEdition}
            detailImages={featured.detailImages}
            description={featured.description}
            lunarCalendarYear={featured.lunarCalendarYear}
            lunarCalendarPaper={featured.lunarCalendarPaper}
            lunarCalendarLocation={featured.lunarCalendarLocation}
          /> :
          isNewsInHome ? <News /> : <MoonSpan />
        }
      </>
    );
  }

  function renderHomeWithInactiveShop(): JSX.Element {
    return (
      <div>Huetown is on a break.</div>
    );
  }

  return (
    props.isShopActive ? renderHomeWithActiveShop() : renderHomeWithInactiveShop()
  );
}

export default Home;
