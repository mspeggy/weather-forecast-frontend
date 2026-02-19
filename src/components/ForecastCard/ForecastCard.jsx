import './ForecastCard.css';


function ForecastCard({ data, cityName }) {
  const dateObject = new Date(data.dt * 1000);

  const formattedDate = dateObject.toLocaleDateString();
  const formattedTime = dateObject.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const temperature = Math.round(data.main.temp);
  const description = data.weather[0].description;
  const mainCondition = data.weather[0].main.toLowerCase();

  const weatherEmojiMap = {
    clear: '☀️',
    clouds: '☁️',
    rain: '🌧️',
    snow: '❄️',
    thunderstorm: '⛈️',
    drizzle: '🌦️',
    mist: '🌫️',
  };

  const weatherEmoji = weatherEmojiMap[mainCondition] || '🌤️';

  return (
    <article className="forecast-card">
      <header className="forecast-card__header">
        <h3 className="forecast-card__city">{cityName}</h3>
      </header>

      <div className="forecast-card__body">
        <p className="forecast-card__date">{formattedDate}</p>
        <p className="forecast-card__time">{formattedTime}</p>

        <div className="forecast-card__weather">
          <span className="forecast-card__emoji">
            {weatherEmoji}
          </span>
          <span className="forecast-card__description">
            {description}
          </span>
        </div>

        <p className="forecast-card__temperature">
          {temperature}°F
        </p>
      </div>
    </article>
  );
}

export default ForecastCard;