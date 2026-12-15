import PageHero from '../components/PageHero.jsx';
import { pricingPlans } from '../data.js';

function PriceTable({ title, rows }) {
  return (
    <div className="price-table">
      <h3>{title}</h3>
      <table>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td className="price-cell">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pricing() {
  return (
    <>
      <PageHero
        title="Pricing"
        subtitle="Transparent costs for rooms, dining, amenities & transport"
        image="https://picsum.photos/seed/pricing-hero/1600/600"
      />

      <section className="section">
        <div className="price-grid">
          <PriceTable title="Rooms & Suites" rows={pricingPlans.rooms} />
          <PriceTable title="Dining & Bar" rows={pricingPlans.dining} />
          <PriceTable title="Amenities" rows={pricingPlans.amenities} />
          <PriceTable title="Transport" rows={pricingPlans.transport} />
        </div>
        <p className="section-note">
          *All prices are in Indian Rupees (₹) and exclusive of applicable taxes. Prices subject to seasonal
          variation.
        </p>
      </section>
    </>
  );
}

export default Pricing;
