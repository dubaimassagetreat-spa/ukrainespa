import { useState } from 'react';
import { site, img, imgSize, waLink } from '../site.js';
import { services } from '../data/services.js';
import ServiceCard from '../components/ServiceCard.jsx';
import { GiftModal, FeedbackForm } from '../components/Forms.jsx';

export function ContactList() {
  return (
    <ul className="contact-list">
      <li><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></li>
      <li><a href={`tel:${site.phone2}`}>{site.phone2Display}</a></li>
      <li><a href={`tel:${site.landline}`}>{site.landlineDisplay}</a></li>
      <li><a href={waLink()} target="_blank" rel="noopener">WhatsApp</a></li>
      <li><a href={site.telegram} target="_blank" rel="noopener">Telegram</a></li>
      <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
      <li><a href={site.mapLink} target="_blank" rel="noopener">{site.address}</a></li>
      <li>Our working hours {site.hours}</li>
    </ul>
  );
}

export default function Home() {
  const [gift, setGift] = useState(false);
  return (
    <>
      <section className="hero">
        <img className="hero-bg" src={img('elixirspa-fallback-1280.webp')} srcSet={`${img('elixirspa-fallback-800.webp')} 800w, ${img('elixirspa-fallback-1280.webp')} 1280w, ${img('elixirspa-fallback.webp')} 1928w`} sizes="100vw" alt="" width="1928" height="1000" fetchpriority="high" decoding="async" />
        <div className="hero-in wrap">
          <h1>EUROPEAN SPA AND MASSAGE CENTER DUBAI</h1>
          <p className="hero-sub">FOCUS ON PROVIDING OUR CLIENTS WITH UNPARALLELED RELAXATION</p>
          <a className="btn" href={site.telegram} target="_blank" rel="noopener">Book Now</a>
        </div>
      </section>

      <section className="section wrap split">
        <div>
          <p className="eyebrow">Elixir SPA</p>
          <h2>GIFT CERTIFICATE</h2>
          <p>Looking for the perfect gift for someone special? Consider treating them with our gift certificates! With our certificates, your loved one can try in any type of treatment.</p>
          <p>Along with their chosen treatment, they'll also have the opportunity to enjoy our luxurious facilities, adding an extra layer of treatment to their experience.</p>
          <p>Give the gift of relaxation and rejuvenation with our gift certificates today!</p>
          <button className="btn" onClick={() => setGift(true)}>BUY NOW</button>
        </div>
        <img className="rounded" src={img('elixirspa_cerificate-600.webp')} alt="Elixir SPA gift certificate" width="600" height="631" loading="lazy" />
      </section>

      <section className="section wrap" id="services">
        <h3 className="title">OUR SPA AND MASSAGE PACKAGES</h3>
        <div className="lead">
          <p>Looking for a premium European spa in Dubai? Elixir is your premier destination for a luxurious European massage center in Dubai. We're nestled in the heart of Downtown Dubai, offering a tranquil escape from the city's hustle.</p>
          <p>Our highly skilled therapists specialize in a wide range of treatments, from soothing relaxation massage in Dubai to invigorating deep tissue and hot stone massages. Experience the ultimate oil massage in Dubai with our signature aromatherapy and Lomi Lomi techniques, all performed with high-quality, organic essential oils.</p>
          <p>Beyond our exceptional massages, we offer salon services like manicures, pedicures, and waxing for men. Our state-of-the-art facilities, including a Russian steam sauna and private treatment rooms, ensure a truly indulgent experience. Choose Elixir when you need pain relief or a quick escape from stress.</p>
        </div>
        <div className="grid">
          {services.map((s) => (
            <ServiceCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      <section className="section wrap">
        <h3 className="title">special combo</h3>
        <div className="split">
          <img
            className="rounded"
            src={imgSize('special_combo_elixirspa.webp', 1024)}
            alt="special_combo_elixirspa"
            width="1024"
            height="1024"
            loading="lazy"
          />
          <div>
            <h4>Moroccan Bath + Massage</h4>
            <p>Moroccan Bath and Tension Relaxation Massage is a great mixture for your body and soul. Tension Relief Massage after that will harmonise your soul and help you to reduce the stress hormone cortisol.</p>
            <div className="price-block">
              <div className="price-row"><span className="price-time">1h 45min</span><span className="price-value">AED 1250</span></div>
              <div className="price-row"><span className="price-time">2h 30min</span><span className="price-value">AED 1500</span></div>
            </div>
            <div className="btn-row">
              <a className="btn" href={`tel:${site.phone}`}>Book Now</a>
              <a className="btn btn-line" href={site.telegram} target="_blank" rel="noopener">Telegram</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section band" id="therapists">
        <div className="wrap narrow">
          <h3 className="title">Our Therapists</h3>
          <p>Experience the healing touch and expertise of our exceptional therapists. Let them guide you on a transformative spa journey, where you can find solace, balance, and renewal. Our dedicated team of therapists is here to ensure that your time with us is truly unforgettable, leaving you feeling revitalized, refreshed, and ready to embrace a renewed sense of well-being.</p>
        </div>
      </section>

      <section className="section wrap narrow" id="about">
        <h3 className="title">About Our Spa</h3>
        <p>Welcome to Elixir Spa Dubai, a premier European spa in Dubai and your ultimate destination for luxury and relaxation. Our spa is a serene haven in the heart of the city, meticulously designed to help you escape the daily hustle and bustle and immerse yourself in a world of tranquility and well-being. From the moment you step through our doors, a captivating and inviting ambiance will set the stage for a truly transformative journey.</p>
        <p>We take immense pride in our commitment to delivering exceptional spa experiences tailored to your individual needs and preferences. Our highly skilled team of therapists, who are passionate about their craft, are dedicated to providing the highest level of personalized service. Their expert knowledge and compassionate approach ensure that every treatment is designed to promote deep relaxation massage in Dubai, rejuvenation, and overall wellness.</p>
        <p>As a leading European massage center in Dubai, we offer a wide and diverse array of massages, each carefully crafted to address specific concerns and deliver a truly memorable experience. Our menu includes classic Swedish and deep tissue massages, as well as specialized therapies like hot stone and aromatherapy. We also specialize in the finest oil massage in Dubai, using a curated selection of premium, organic essential oils to nourish your skin and calm your mind. Each session is customized to suit your unique preferences, ensuring you receive the perfect treatment.</p>
        <p>Beyond our extensive massage offerings, we also provide luxurious facial treatments that harness the power of premium skincare products and advanced techniques. Whether you're seeking anti-aging benefits, deep hydration, or a radiant glow, our facials are designed to restore and revitalize your skin, leaving you feeling and looking refreshed.</p>
        <p>Elixir Spa Dubai boasts state-of-the-art facilities that further enhance your spa experience. Our serene treatment rooms, relaxing lounge area, Jacuzzi, sauna, and steam room are all designed to help you unwind and embrace total relaxation. We prioritize your comfort, privacy, and satisfaction, and our commitment to using high-quality products and maintaining impeccable hygiene standards ensures that every visit with us exceeds your expectations.</p>
        <p>Escape to Elixir Spa Dubai and allow us to take you on a transformative journey of self-care and rejuvenation. Experience the pinnacle of luxury, serenity, and wellness as we help you unwind, replenish your energy, and restore your inner harmony. Your well-being is our passion, and we eagerly look forward to welcoming you to our exquisite oasis of relaxation.</p>
      </section>

      <section className="section wrap split" id="contacts">
        <div>
          <h4 className="title-sm">Contacts</h4>
          <ContactList />
        </div>
        <iframe
          className="map"
          title="Map"
          loading="lazy"
          src="https://maps.google.com/maps?t=m&output=embed&iwloc=near&z=16&q=Elixir+Spa+%26+Health+Club"
        />
      </section>

      <section className="section wrap narrow">
        <h2 className="title">Submit Complaints &amp; Suggestions</h2>
        <FeedbackForm />
      </section>

      {gift && <GiftModal onClose={() => setGift(false)} />}
    </>
  );
}
