import './About.css';

function About() {
  return (
    <main className="about">
      <section className="about__hero">
        <h1 className="about__title">About This Weather App</h1>
        <p className="about__subtitle">
          This application fetches a 5-day weather forecast for any city
          using the OpenWeatherMap API. Users can view the forecast in
          Fahrenheit.
        </p>
      </section>

      <section className="about__features">
        <h2 className="about__features-title">Features</h2>
        <ul className="about__features-list">
          <li className="about__feature">Search any city worldwide</li>
          <li className="about__feature">5-day weather forecast with date and temperature</li>
          <li className="about__feature">Focused on Fahrenheit input</li>
          <li className="about__feature">Responsive design for all devices</li>
          <li className="about__feature">Weather condition emojis for quick reference</li>
        </ul>
      </section>

      <section className="about__footer-note">
        <p>© 2026. All Rights Reserved. Built with React and the OpenWeatherMap API.</p>
      </section>
    </main>
  );
}

export default About;
