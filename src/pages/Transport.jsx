import PageHero from '../components/PageHero.jsx';
import Card from '../components/Card.jsx';
import { vehicles, staff } from '../data.js';

function Transport() {
  const transportHead = staff.find((s) => s.id === 'transport-head');

  return (
    <>
      <PageHero
        title="Pickup & Drop Transport"
        subtitle="Airport, railway station, and city transfers"
        image="https://picsum.photos/seed/transport-hero/1600/600"
      />

      <section className="section">
        <p className="section-text">
          Our in-house fleet offers reliable pickup and drop services to and from Kempegowda International
          Airport, Bangalore City Railway Station, and anywhere within the city. All vehicles are
          air-conditioned, sanitized, and driven by verified chauffeurs.
        </p>
        <div className="card-grid">
          {vehicles.map((vehicle) => (
            <Card
              key={vehicle.id}
              image={vehicle.image}
              title={vehicle.name}
              subtitle={`${vehicle.capacity} · ${vehicle.price}`}
              description={vehicle.description}
            />
          ))}
        </div>
      </section>

      {transportHead && (
        <section className="section section-alt">
          <h2 className="section-title">Fleet Manager</h2>
          <div className="staff-card standalone">
            <img src={transportHead.image} alt={transportHead.name} loading="lazy" />
            <h4>{transportHead.name}</h4>
            <p>{transportHead.role}</p>
          </div>
        </section>
      )}
    </>
  );
}

export default Transport;
