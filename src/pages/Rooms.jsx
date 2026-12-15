import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { rooms } from '../data.js';

function Rooms() {
  return (
    <>
      <PageHero
        title="Rooms & Suites"
        subtitle="Comfort tailored to every kind of stay"
        image="https://picsum.photos/seed/rooms-hero/1600/600"
      />

      <section className="section">
        <div className="room-list">
          {rooms.map((room, idx) => (
            <div key={room.id} className={`room-row ${idx % 2 === 1 ? 'reverse' : ''}`}>
              <img src={room.image} alt={room.name} loading="lazy" className="room-image" />
              <div className="room-info">
                <h3>{room.name}</h3>
                <p className="room-meta">
                  {room.size} · {room.occupancy}
                </p>
                <p>{room.description}</p>
                <ul className="feature-list">
                  {room.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className="room-price">₹{room.price.toLocaleString('en-IN')} / night</p>
                <Link to="/contact" className="btn btn-primary">
                  Book This Room
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Rooms;
