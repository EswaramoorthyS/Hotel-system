import PageHero from '../components/PageHero.jsx';
import Card from '../components/Card.jsx';
import { amenities } from '../data.js';

function Amenities() {
  return (
    <>
      <PageHero
        title="Amenities"
        subtitle="Pool, fun zone, spa, gym, banquet hall, and gardens"
        image="https://picsum.photos/seed/amenities-hero/1600/600"
      />

      <section className="section">
        <div className="card-grid">
          {amenities.map((item) => (
            <Card key={item.id} image={item.image} title={item.name} description={item.description} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Amenities;
