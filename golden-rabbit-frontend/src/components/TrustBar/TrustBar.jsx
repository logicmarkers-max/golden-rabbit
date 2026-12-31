import React from 'react';
import { Leaf, Store, MessageCircle, Headphones } from 'lucide-react';
import './TrustBar.css';

const items = [
  { icon: Leaf, label: 'Green crackers', detail: 'No joined or banned crackers' },
  { icon: Store, label: 'Licensed shop', detail: 'Skynet Crackers, Sivakasi' },
  { icon: MessageCircle, label: 'Enquire on WhatsApp', detail: 'We confirm prices and pick-up' },
  { icon: Headphones, label: 'Help choosing', detail: 'Tell us your budget' },
];

const TrustBar = () => (
  <section className="trust-bar" id="offers" aria-label="Store highlights">
    <div className="trust-bar-inner">
      {items.map(({ icon: IconComponent, label, detail }) => (
        <div key={label} className="trust-item">
          <div className="trust-icon">
            <IconComponent size={22} strokeWidth={2} />
          </div>
          <div className="trust-text">
            <span className="trust-label">{label}</span>
            <span className="trust-detail">{detail}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default TrustBar;
