import PageHero from '../components/PageHero.jsx';
import { staff, hotel } from '../data.js';

function About() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle={`The story behind ${hotel.name}`}
        image="https://picsum.photos/seed/about-hotel/1600/600"
      />

      <section className="section">
        <h2 className="section-title">Our Story</h2>
        <p className="section-text">
          Established in Bangalore, {hotel.name} has grown into one of the city's most loved hospitality
          destinations. Nestled close to MG Road, we offer easy access to the city's business districts,
          shopping streets, and tech parks, while providing a peaceful retreat with gardens, a pool, and
          fine dining.
        </p>
        <p className="section-text">
          Our mission is simple: deliver warm, genuine hospitality backed by modern comfort — from the
          moment our pickup vehicle meets you at the airport to the moment you check out.
        </p>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Why Choose Us</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>Prime Location</h4>
            <p>Minutes from MG Road, tech parks, and Kempegowda International Airport.</p>
          </div>
          <div className="feature-item">
            <h4>All-in-One Comfort</h4>
            <p>Rooms, dining, bar, pool, fun zone, spa, and transport — all on one property.</p>
          </div>
          <div className="feature-item">
            <h4>24/7 Guest Support</h4>
            <p>Round-the-clock front desk, concierge, and in-room dining support.</p>
          </div>
          <div className="feature-item">
            <h4>Family &amp; Business Friendly</h4>
            <p>Dedicated family suites and fun zone alongside business-ready executive rooms.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Meet Our Team</h2>
        <div className="staff-grid">
          {staff.map((member) => (
            <div key={member.id} className="staff-card">
              <img src={member.image} alt={member.name} loading="lazy" />
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default About;
