import { useEffect, useState } from 'react';
import { services } from '../data/services.js';
import { waLink, img } from '../site.js';

// The WordPress forms are replaced by forms that open WhatsApp with a
// pre-filled message, so no server or database is needed.
const field = (form, name) => (form.elements[name]?.value || '').trim();

export function GiftModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const text = [
      '🎁 Gift certificate order',
      `Massage: ${field(f, 'massage_type')}`,
      `Beneficiary: ${field(f, 'beneficiary_name')}`,
      `Beneficiary phone: ${field(f, 'beneficiary_phone')}`,
      `My name: ${field(f, 'your_name')}`,
      `My phone: ${field(f, 'your_phone')}`,
    ].join('\n');
    window.open(waLink(text), '_blank', 'noopener');
    onClose();
  };

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Gift certificate" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" onClick={onClose}>×</button>
        <img className="modal-img" src={img('bc_elixir_face_copy_.jpg.webp')} alt="bc_elixir_face" />
        <h3>Gift certificate at Elixir SPA</h3>
        <p className="modal-note">The certificate is valid for 3 months from the date of sale.</p>
        <form className="form" onSubmit={submit}>
          <label className="full">
            Select a Massage *
            <select name="massage_type" required defaultValue={services[0].title}>
              {services.map((s) => (
                <option key={s.slug}>{s.title}</option>
              ))}
            </select>
          </label>
          <label>
            Beneficiary Name *
            <input name="beneficiary_name" required placeholder="Whos the certificate for?" />
          </label>
          <label>
            Beneficiary Phone *
            <input name="beneficiary_phone" type="tel" required placeholder="Phone" />
          </label>
          <label>
            Your Name *
            <input name="your_name" required placeholder="Name" />
          </label>
          <label>
            Your Phone *
            <input name="your_phone" type="tel" required placeholder="Phone" />
          </label>
          <button className="btn full" type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export function FeedbackForm() {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const text = [
      'Complaints & Suggestions',
      `Name: ${field(f, 'name')}`,
      `Phone: ${field(f, 'phone')}`,
      `Message: ${field(f, 'message')}`,
    ].join('\n');
    window.open(waLink(text), '_blank', 'noopener');
    setSent(true);
    f.reset();
  };
  return (
    <form className="form" onSubmit={submit}>
      <label>
        Name *
        <input name="name" required placeholder="Name" />
      </label>
      <label>
        Phone *
        <input name="phone" type="tel" required placeholder="Phone" />
      </label>
      <label className="full">
        Message *
        <textarea name="message" rows="4" required placeholder="Your message" />
      </label>
      <button className="btn full" type="submit">Submit</button>
      {sent && <p className="form-ok full">Thank you! Your message opens in WhatsApp — press send to deliver it.</p>}
    </form>
  );
}
