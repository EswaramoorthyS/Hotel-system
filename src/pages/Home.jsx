import { Link } from 'react-router-dom';
import { rooms, amenities, hotel } from '../data.js';
import Card from '../components/Card.jsx';

function Home() {
  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: 'url(https://picsum.photos/seed/hotel-hero/1600/900)' }}
      >
        <div className="hero-overlay">
          <h1>{hotel.name}</h1>
          <p className="hero-tagline">{hotel.tagline}</p>
          <p className="hero-sub">
            Rooms &amp; Suites • Multi-Cuisine Dining • Bar &amp; Liquor • Pool &amp; Fun Zone • Pickup/Drop
            Transport
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Book Now
            </Link>
            <Link to="/rooms" className="btn btn-outline">
              Explore Rooms
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Welcome to the Garden City</h2>
        <p className="section-text">
          Located in the heart of Bangalore, {hotel.name} blends modern luxury with warm Indian hospitality.
          Whether you're here for business or leisure, enjoy spacious rooms and suites, award-winning
          multi-cuisine restaurants, a full-service bar, a resort-style pool, a dedicated fun zone for
          families, and reliable pickup/drop transport — all under one roof.
        </p>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Featured Rooms &amp; Suites</h2>
        <div className="card-grid">
          {rooms.slice(0, 3).map((room) => (
            <Card
              key={room.id}
              image={room.image}
              title={room.name}
              subtitle={`₹${room.price.toLocaleString('en-IN')} / night · ${room.occupancy}`}
              description={room.description}
            >
              <Link to="/rooms" className="card-link">
                View Details →
              </Link>
            </Card>
          ))}
        </div>
        <div className="center">
          <Link to="/rooms" className="btn btn-primary">
            View All Rooms &amp; Suites
          </Link>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Hotel Amenities</h2>
        <div className="card-grid">
          {amenities.slice(0, 3).map((item) => (
            <Card key={item.id} image={item.image} title={item.name} description={item.description} />
          ))}
        </div>
        <div className="center">
          <Link to="/amenities" className="btn btn-outline">
            See All Amenities
          </Link>
        </div>
      </section>

      <section className="section section-alt promo-banner">
        <h2>Pickup &amp; Drop Transport Available</h2>
        <p>Airport, railway station, and city transfers in sedans, SUVs, luxury cars, and tempo travellers.</p>
        <Link to="/transport" className="btn btn-primary">
          View Transport Options
        </Link>
      </section>
    </>
  );
}

export default Home;
