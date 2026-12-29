
function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <span>ABOUT HORIZON COURTS</span>
        <h2>
          More Than Tennis.
          <br />
          It's A Community.
        </h2>
      </div>

      <div className="about-cards">

        <div className="about-card">
          <img src="https://vivasport.be/_next/image?url=%2Fimages%2Fdestinations%2Fpadel%2Ffood.jpg&w=1200&q=75" alt="Tennis courts" />
          <div className="card-content">
            <h3>Professional Hard Courts</h3>
            <p>Enjoy premium courts designed for the best playing experience.</p>
          </div>
        </div>

        <div className="about-card">
          <img src="https://vivasport.be/_next/image?url=%2Fimages%2Fdestinations%2Fpadel%2Faccomodation-gallery-10.jpg&w=640&q=90" alt="Tennis training" />
          <div className="card-content">
            <h3>Private & Group Lessons</h3>
            <p>Improve your skills with professional coaching programs.</p>
          </div>
        </div>

        <div className="about-card">
          <img src="https://vivasport.be/_next/image?url=%2Fimages%2Fdestinations%2Fpadel%2Faccomodation-gallery-13.webp&w=640&q=90" alt="Tennis club" />
          <div className="card-content">
            <h3>100+ Pro Coaches</h3>
            <p>Learn from experienced coaches and become a champion.</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;
