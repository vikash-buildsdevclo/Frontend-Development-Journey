
function Services() {
  return (
    <section className="services" id="services">

      <div className="services-heading">
        <span>WHAT WE OFFER</span>
        <h2>
          Our Services
          <br />
          Designed For You.
        </h2>

        <p>
          Whether you're a beginner or a professional,
          we have everything you need to improve your game.
        </p>
      </div>

      <div className="services-container">

        <div className="service-card">
          <img
            src="https://vivasport.be/_next/image?url=%2Fimages%2Fdestinations%2Fpadel%2Fpadel_women.png&w=640&q=75"
            alt="Tennis training program"
          />

          <div className="service-content">
            <h3>Training Programs</h3>
            <p>
              Improve your tennis skills with expert coaching
              and personalised training.
            </p>
            <a href="#coaches">Explore Programs ↗</a>
          </div>
        </div>

        <div className="service-card">
          <img
            src="https://vivasport.be/_next/image?url=%2Fimages%2Fdestinations%2Fpadel%2Ftraining-02.jpg&w=384&q=75"
            alt="Tennis court access"
          />

          <div className="service-content">
            <h3>Court Access</h3>
            <p>
              Book premium tennis courts and enjoy
              an excellent playing experience.
            </p>
            <a href="#contacts">Book A Court ↗</a>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Services;
