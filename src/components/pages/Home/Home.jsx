import { useState } from 'react';
import { fetchFiveDayForecast } from '../../utils/OpenWeatherMapApi';
import ForecastCard from '../../ForecastCard/ForecastCard';
import Preloader from '../../Preloader/Preloader';
import { MAX_VISIBLE_CARDS } from '../../utils/constants';
import './Home.css';

function Home() {
  const [cityName, setCityName] = useState('');
  const [forecastList, setForecastList] = useState([]);
  const [visibleCount, setVisibleCount] = useState(MAX_VISIBLE_CARDS);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  


  function handleSearch(event) {
    event.preventDefault();

    if (!cityName) return;

    setIsLoading(true);
    setErrorMessage('');

    fetchFiveDayForecast(cityName)
      .then((data) => {
        // Filter to one forecast per day (12:00 PM)
        const dailyData = data.list.filter((item) =>
          item.dt_txt.includes('12:00:00')
        );

        setForecastList(dailyData);
        setVisibleCount(MAX_VISIBLE_CARDS);
      })
      .catch(() => {
        setErrorMessage(
          'Sorry, something went wrong during the request. There may be a connection issue or the server may be down. Please try again later.'
        );
      })
      .finally(() => setIsLoading(false));
  }

  return (
    <main className= "home">
      <section className="home__search">
        <form className="home__form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter city name"
            required
            className="home__input"
            value={cityName}
            onChange={(event) => setCityName(event.target.value)}
          />
          <button type="submit" className="home__button">
            Search
          </button>
        </form>
      </section>

      {isLoading && <Preloader />}

      {errorMessage && (
        <p className="home__error">{errorMessage}</p>
      )}

      <section className="home__grid">
        {forecastList.slice(0, visibleCount).map((item) => (
          <ForecastCard
            key={item.dt}
            cityName={cityName}
            data={item}
          />
        ))}
      </section>

      {visibleCount < forecastList.length && (
        <button
          className="home__show-more"
          onClick={() => setVisibleCount(visibleCount + 3)}
        >
          Show More
        </button>
      )}
    </main>
  );
}

export default Home;