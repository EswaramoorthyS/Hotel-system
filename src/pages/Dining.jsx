import PageHero from '../components/PageHero.jsx';
import Card from '../components/Card.jsx';
import { diningOutlets, beverageCategories } from '../data.js';

function Dining() {
  return (
    <>
      <PageHero
        title="Dining & Bar"
        subtitle="Multi-cuisine restaurants, beverages, and liquor — all under one roof"
        image="https://picsum.photos/seed/dining-hero/1600/600"
      />

      <section className="section">
        <h2 className="section-title">Our Restaurants &amp; Bar</h2>
        <div className="card-grid">
          {diningOutlets.map((outlet) => (
            <Card
              key={outlet.id}
              image={outlet.image}
              title={outlet.name}
              subtitle={`Open: ${outlet.hours}`}
              description={outlet.description}
            />
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Food &amp; Beverage Menu Highlights</h2>
        <div className="feature-grid">
          {beverageCategories.map((category) => (
            <div key={category.name} className="feature-item">
              <h4>{category.name}</h4>
              <ul className="feature-list">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="section-note">
          *Liquor and bar service is available to guests aged 21 and above, in accordance with Karnataka
          state excise regulations.
        </p>
      </section>
    </>
  );
}

export default Dining;
