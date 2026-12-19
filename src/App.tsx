import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

/* Components */
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './components/Home';
import Item from './components/Item';
import MoonSpan from './components/MoonSpan';
import News from './components/News';
import NotFound from './components/NotFound';
import PrivacyPolicy from './components/PrivacyPolicy';
import RedirectToMoonSpace from './components/RedirectToMoonSpace';
import TermsOfUse from './components/TermsOfUse';
import ScrollToTop from './components/ScrollToTop';
import Shop from './components/Shop';
import Veganly from './components/Veganly';

/* Interfaces */
import ItemProps from './interfaces/ItemProps';

/* Constants */
import itemsCollection from './constants/items-collection';
import routes from './constants/routes';

/* Helpers */
import formatText from './helpers/format-text';

function App(): JSX.Element {
  const [isBreakpointXs, setIsBreakpointXs] = useState<boolean>(true);
  const [viewportWidth, setViewportWidth] = useState<number>(window.innerWidth);
  const month: string = '06';
  const day: string = '30';
  const isShopActive: boolean = new Date() < new Date(`2027-${month}-${day}`);

  useEffect(() => {
    const breakpointSm: number = 576;
    const resize: string = 'resize';
    window.addEventListener(resize, getViewportWidth);
    setIsBreakpointXs(viewportWidth < breakpointSm);
    return () => window.removeEventListener(resize, getViewportWidth);
  }, [viewportWidth]);

  function getViewportWidth(): void {
    setViewportWidth(window.innerWidth);
  }

  function renderItemRoute(item: ItemProps, index: number): JSX.Element {
    return (
      <Route
        key={`${formatText.formatLettersAndNumbers(item.title.slice(0, 8))}-${index}`}
        path={formatText.formatItemRoutePath(item.category, item.title)}
        element={
          <Item
            id={item.id}
            category={item.category}
            title={item.title}
            subtitle={item.subtitle}
            featureImage={item.featureImage}
            info={item.info}
            price={item.price}
            printEdition={item.printEdition}
            detailImages={item.detailImages}
            description={item.description}
            lunarCalendarYear={item.lunarCalendarYear}
            lunarCalendarPaper={item.lunarCalendarPaper}
            lunarCalendarLocation={item.lunarCalendarLocation}
            isSoldOut={item.isSoldOut}
          />
        }
      />
    )
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header isHeaderBreakpointXs={isBreakpointXs} isShopActive={isShopActive} />
      <main id="main">
        <Routes>
          {isShopActive ?
            <>
              <Route path={`/${routes.about}`} element={<About />} />
              <Route path={`/${routes.shop}`} element={<Shop />} />
              <Route path={`/${routes.news}`} element={<News />} />
              <Route path={`/${routes.privacyPolicy}`} element={<PrivacyPolicy />} />
              <Route path={`/${routes.termsOfUse}`} element={<TermsOfUse />} />
              <Route path={`/${routes.veganly}`} element={<Veganly />} />
              <Route path={`/${routes.moonSpace}`} element={<MoonSpan />} />
              <Route path={`/${routes.moonSpan}`} element={<RedirectToMoonSpace />} />
              {itemsCollection.map(renderItemRoute)}
            </>
          : null}
          <Route path="/" element={<Home isShopActive={isShopActive} />} />
          <Route path={`/${routes.contact}`} element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {isShopActive ? <Footer isFooterBreakpointXS={isBreakpointXs} /> : null}
    </BrowserRouter>
  );
}

export default App;
