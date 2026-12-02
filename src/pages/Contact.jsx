import { site } from '../site.js';

export default function Contact() {
  return (
    <>
      <iframe
        className="map map-wide"
        title="Map"
        src="https://maps.google.com/maps?t=m&output=embed&iwloc=near&z=16&q=25.18449550%2C+55.25525720"
      />
      <section className="section wrap narrow center">
        <p className="eyebrow">Contact Us</p>
        <h1>Have questions? <br />Get in touch!</h1>
        <p>Get in touch with us for bookings, inquiries, or any assistance. Our team is here to provide you with a relaxing and comfortable experience. We look forward to hearing from you.</p>
        <ul className="contact-list">
          <li>{site.address}</li>
          <li><a href={`tel:${site.contactPagePhone}`}>{site.contactPagePhoneDisplay}</a></li>
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
        </ul>
      </section>
    </>
  );
}
