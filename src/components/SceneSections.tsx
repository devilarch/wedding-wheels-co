import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowRight,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  User,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  CHAPTERS,
  CRAFT_HIGHLIGHTS,
  FLEET_CARS,
  WEDDING_PACKAGES,
  buildWhatsAppLink,
} from '../data/weddingData';

interface SceneSectionsProps {
  activeChapter: number;
  onSelectChapter: (idx: number) => void;
}

const WEDDING_CHIPS = ['Groom & Baraat', 'Bride & Groom Vidaai', 'Full-Day Charter'];
const CAB_CHIPS = ['Airport & Station', 'Local City Ride', 'Outstation Bihar'];

export const SceneSections: React.FC<SceneSectionsProps> = ({
  activeChapter,
  onSelectChapter,
}) => {
  const [weddingPick, setWeddingPick] = useState(WEDDING_CHIPS[0]);
  const [cabPick, setCabPick] = useState(CAB_CHIPS[0]);
  const [selectedCarId, setSelectedCarId] = useState(FLEET_CARS[0].id);
  const [selectedPkgIndex, setSelectedPkgIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedCraft, setSelectedCraft] = useState(0);
  const [craftSwapping, setCraftSwapping] = useState(false);

  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copySwapping, setCopySwapping] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [pickupArea, setPickupArea] = useState('Ashiana Road, Patna');
  const [occasion, setOccasion] = useState(WEDDING_PACKAGES[0].title);
  const [preferredCar, setPreferredCar] = useState(`${FLEET_CARS[0].name} (${FLEET_CARS[0].variant.split(' · ')[0]})`);

  useEffect(() => {
    QRCode.toDataURL(BRAND_INFO.whatsappUrl, {
      width: 240,
      margin: 1,
      color: {
        dark: '#08090d',
        light: '#f5f2eb',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (activeChapter !== 1 && drawerOpen) {
      setDrawerOpen(false);
    }
  }, [activeChapter, drawerOpen]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [drawerOpen]);

  const handleSelectCraft = (idx: number) => {
    if (idx === selectedCraft) return;
    setCraftSwapping(true);
    setTimeout(() => {
      setSelectedCraft(idx);
      setCraftSwapping(false);
    }, 110);
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.phoneRaw);
      setCopySwapping(true);
      setTimeout(() => {
        setCopiedPhone(true);
        setCopySwapping(false);
      }, 90);
      setTimeout(() => {
        setCopySwapping(true);
        setTimeout(() => {
          setCopiedPhone(false);
          setCopySwapping(false);
        }, 90);
      }, 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const currentPkg = WEDDING_PACKAGES[selectedPkgIndex];
  const currentCraft = CRAFT_HIGHLIGHTS[selectedCraft];

  const customInquiryHref = buildWhatsAppLink(
    `Hello ${BRAND_INFO.owner} ji,\nI would like to enquire about ${BRAND_INFO.name}.\n` +
      `Name: ${guestName || 'Guest'}\n` +
      `Vehicle: ${preferredCar}\n` +
      `Occasion: ${occasion}\n` +
      `Date: ${eventDate || 'To be confirmed'}\n` +
      `Pickup area: ${pickupArea || 'Patna'}\n` +
      `Please share availability and tariff.`
  );

  return (
    <main className="stages-layer">
      {/* 01 · Arrival (Split Pillars: Wedding Cars & Cab Service) */}
      {activeChapter === 0 && (
        <section className="stage stage-split-hero" aria-label="Arrival">
          <div className="split-hero-wrap">
            <div className="split-hero-intro">
              <div className="sig-row split-sig-row">
                <span className="sig-line" />
                <span className="sig-text">{BRAND_INFO.subtitle}</span>
              </div>
              <h1 className="split-hero-title">Wedding cars &amp; cab service in Patna</h1>
              <p className="split-hero-sub">
                Choose ceremonial floral wedding rentals or everyday chauffeur-driven cabs — direct
                booking with {BRAND_INFO.owner}.
              </p>
            </div>

            <div className="split-pillars">
              {/* Pillar 1: Wedding Cars */}
              <article className="pillar-card" aria-label="Wedding Car Rental">
                <div className="pillar-media is-wedding">
                  <img
                    src="/images/sedan-side.jpg"
                    alt="Floral decorated midnight-blue wedding sedan"
                    draggable={false}
                  />
                  <span className="pillar-badge">Wedding Cars</span>
                </div>
                <div className="pillar-body">
                  <h2 className="pillar-title">Ceremonial Wedding Rentals</h2>
                  <p className="pillar-desc">
                    Fresh floral hood bouquets, satin V-ribbons, and uniformed chauffeurs arriving
                    ahead of every muhurat.
                  </p>
                  <div className="pillar-chips" role="group" aria-label="Wedding occasion">
                    {WEDDING_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setWeddingPick(chip)}
                        className={`pillar-chip ${weddingPick === chip ? 'is-active' : ''}`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                  <div className="pillar-actions">
                    <a
                      href={buildWhatsAppLink(
                        `Hello ${BRAND_INFO.owner} ji, I would like to book a wedding car for ${weddingPick}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary pillar-btn-grow"
                    >
                      <MessageCircle size={16} strokeWidth={1.5} />
                      <span>Book Wedding Car</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectChapter(1)}
                      className="btn-secondary"
                    >
                      <span>Packages</span>
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </article>

              {/* Pillar 2: Cab Service */}
              <article className="pillar-card" aria-label="Cab Service">
                <div className="pillar-media is-cab">
                  <img
                    src="/images/cab-white.jpg"
                    alt="Clean pearl-white executive sedan for cab service"
                    draggable={false}
                  />
                  <span className="pillar-badge">Cab Service</span>
                </div>
                <div className="pillar-body">
                  <h2 className="pillar-title">City, Airport &amp; Outstation Cabs</h2>
                  <p className="pillar-desc">
                    Spotless AC executive sedan for Patna Airport pickups, railway drops, hourly
                    city trips, and Bihar outstation travel.
                  </p>
                  <div className="pillar-chips" role="group" aria-label="Cab ride type">
                    {CAB_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setCabPick(chip)}
                        className={`pillar-chip ${cabPick === chip ? 'is-active' : ''}`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                  <div className="pillar-actions">
                    <a
                      href={buildWhatsAppLink(
                        `Hello ${BRAND_INFO.owner} ji, I would like to book a cab (${cabPick}) in Patna.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary pillar-btn-grow"
                    >
                      <MessageCircle size={16} strokeWidth={1.5} />
                      <span>Book a Cab</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setOccasion('City & outstation cab');
                        onSelectChapter(3);
                      }}
                      className="btn-secondary"
                    >
                      <span>Reserve</span>
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      {/* 02 · Fleet & Packages */}
      {activeChapter === 1 && (
        <section className="stage stage-fleet" aria-label="Fleet and packages">
          <div className="fleet-stage-inner">
            <div className="fleet-header">
              <div className="sig-row">
                <span className="sig-num tabular">{CHAPTERS[1].number}</span>
                <span className="sig-line" />
                <span className="sig-text">{CHAPTERS[1].label}</span>
              </div>
              <h2 className="section-title">{CHAPTERS[1].headline}</h2>
            </div>

            <div className="fleet-cars-grid" role="list" aria-label="Available vehicles">
              {FLEET_CARS.map((car) => {
                const isSelected = selectedCarId === car.id;
                const carLabel = `${car.name} (${car.variant.split(' · ')[0]})`;
                return (
                  <article
                    key={car.id}
                    role="listitem"
                    className={`fleet-car-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedCarId(car.id);
                      setPreferredCar(carLabel);
                    }}
                  >
                    <div className="fleet-car-media">
                      <img
                        src={car.image}
                        alt={`${car.name} — ${car.variant}`}
                        style={car.objectPosition ? { objectPosition: car.objectPosition } : undefined}
                        draggable={false}
                      />
                      <span className="fleet-car-tag">{car.tag}</span>
                    </div>
                    <div className="fleet-car-body">
                      <h3 className="fleet-car-name">{car.name}</h3>
                      <div className="fleet-car-variant">{car.variant}</div>
                      <p className="fleet-car-summary">{car.summary}</p>
                      <div className="fleet-car-actions">
                        <a
                          href={buildWhatsAppLink(car.whatsappPrefill)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary fleet-car-cta"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MessageCircle size={15} strokeWidth={1.5} />
                          <span>Enquire</span>
                        </a>
                        <button
                          type="button"
                          className="btn-secondary fleet-car-reserve"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCarId(car.id);
                            setPreferredCar(carLabel);
                            onSelectChapter(3);
                          }}
                        >
                          <span>Reserve</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="fleet-dock">
              <div className="occasion-cards">
                {WEDDING_PACKAGES.map((pkg, idx) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => {
                      setSelectedPkgIndex(idx);
                      setDrawerOpen(true);
                    }}
                    className={`occasion-card ${selectedPkgIndex === idx ? 'is-selected' : ''}`}
                  >
                    <span className="occasion-meta">{pkg.occasion}</span>
                    <span className="occasion-name">{pkg.title}</span>
                    <span className="occasion-timing">{pkg.timing}</span>
                  </button>
                ))}
              </div>

              <div className="fleet-dock-actions">
                <button
                  type="button"
                  onClick={() => setDrawerOpen((o) => !o)}
                  className="btn-secondary"
                >
                  <span>{drawerOpen ? 'Hide details' : 'Details'}</span>
                </button>
                <a
                  href={buildWhatsAppLink(currentPkg.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={16} strokeWidth={1.5} />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div
            className={`package-drawer ${drawerOpen ? 'is-open' : ''}`}
            role="dialog"
            aria-label={currentPkg.title}
            aria-hidden={!drawerOpen}
          >
            <div className="drawer-top">
              <div>
                <span className="drawer-kicker">{currentPkg.occasion}</span>
                <h3 className="drawer-title">{currentPkg.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="icon-btn"
                aria-label="Close package details"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <p className="drawer-desc">{currentPkg.summary}</p>
            <ul className="check-list">
              {currentPkg.inclusions.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={1.5} className="accent-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="drawer-footer">
              <a
                href={buildWhatsAppLink(currentPkg.whatsappPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 03 · Craft & Florals */}
      {activeChapter === 2 && (
        <section className="stage stage-left" aria-label="Craft and florals">
          <div className="surface-card">
            <div className="sig-row">
              <span className="sig-num tabular">{CHAPTERS[2].number}</span>
              <span className="sig-line" />
              <span className="sig-text">{CHAPTERS[2].label}</span>
            </div>

            <h2 className="section-title">{CHAPTERS[2].headline}</h2>
            <p className="section-lead">{CHAPTERS[2].subline}</p>

            <div className="craft-list">
              {CRAFT_HIGHLIGHTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectCraft(idx)}
                  className={`craft-item ${selectedCraft === idx ? 'is-active' : ''}`}
                >
                  <span className="craft-num tabular">{item.number}</span>
                  <span className="craft-title">{item.title}</span>
                </button>
              ))}
            </div>

            <div className={`detail-box ${craftSwapping ? 'is-swapping' : ''}`}>
              <div className="detail-meta">{currentCraft.summary}</div>
              <p className="detail-body">{currentCraft.detail}</p>
            </div>
          </div>
        </section>
      )}

      {/* 04 · Reserve */}
      {activeChapter === 3 && (
        <section className="stage stage-right" aria-label="Reserve a wedding sedan">
          <div className="surface-card">
            <div className="sig-row">
              <span className="sig-num tabular">{CHAPTERS[3].number}</span>
              <span className="sig-line" />
              <span className="sig-text">{CHAPTERS[3].label}</span>
            </div>

            <h2 className="section-title">{CHAPTERS[3].headline}</h2>
            <p className="section-lead">{CHAPTERS[3].subline}</p>

            <div className="form-grid">
              <label className="form-field field">
                <span>Your name</span>
                <input
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder="Rahul Sharma"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </label>
              <label className="form-field field">
                <span>Wedding date</span>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </label>
              <label className="form-field field">
                <span>Occasion</span>
                <select value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  {WEDDING_PACKAGES.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                  <option value="Pre-wedding shoot">Pre-wedding shoot</option>
                </select>
              </label>
              <label className="form-field field">
                <span>Preferred car</span>
                <select value={preferredCar} onChange={(e) => setPreferredCar(e.target.value)}>
                  {FLEET_CARS.map((car) => {
                    const label = `${car.name} (${car.variant.split(' · ')[0]})`;
                    return (
                      <option key={car.id} value={label}>
                        {label}
                      </option>
                    );
                  })}
                  <option value="Any available car">Any available car</option>
                </select>
              </label>
              <label className="form-field field">
                <span>Pickup area</span>
                <input
                  type="text"
                  enterKeyHint="done"
                  placeholder="Ashiana Road, Patna"
                  value={pickupArea}
                  onChange={(e) => setPickupArea(e.target.value)}
                />
              </label>
            </div>

            <div className="btn-row card-actions">
              <a
                href={customInquiryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onSelectChapter(4)}
                className="btn-secondary"
              >
                <span>Direct contact</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 05 · Contact */}
      {activeChapter === 4 && (
        <section className="stage stage-right" aria-label="Contact Wedding Wheels Co.">
          <div className="contact-layout">
            <div className="surface-card contact-card">
              <div className="sig-row">
                <span className="sig-num tabular">{CHAPTERS[4].number}</span>
                <span className="sig-line" />
                <span className="sig-text">{CHAPTERS[4].label}</span>
              </div>

              <h2 className="section-title">{CHAPTERS[4].headline}</h2>
              <p className="section-lead">{CHAPTERS[4].subline}</p>

              <div className="contact-grid">
                <div className="contact-tile">
                  <User size={16} strokeWidth={1.5} className="tile-icon" />
                  <div>
                    <div className="tile-label">Owner</div>
                    <div className="tile-value">{BRAND_INFO.owner}</div>
                    <div className="tile-sub">{BRAND_INFO.name}</div>
                  </div>
                </div>

                <div className="contact-tile">
                  <Phone size={16} strokeWidth={1.5} className="tile-icon" />
                  <div>
                    <div className="tile-label">Phone & WhatsApp</div>
                    <div className="tile-value tabular">{BRAND_INFO.phoneDisplay}</div>
                    <div className="tile-links">
                      <a href={BRAND_INFO.phoneTel} className="inline-action">
                        Call now
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className={`inline-action ${copySwapping ? 'is-swapping' : ''}`}
                      >
                        <Copy size={12} strokeWidth={1.5} />
                        <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="contact-tile">
                  <MapPin size={16} strokeWidth={1.5} className="tile-icon" />
                  <div>
                    <div className="tile-label">Location</div>
                    <div className="tile-value">{BRAND_INFO.address}</div>
                    <a
                      href={BRAND_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-action"
                    >
                      <span>Open in Maps</span>
                      <ExternalLink size={12} strokeWidth={1.5} />
                    </a>
                  </div>
                </div>

                <div className="contact-tile">
                  <Calendar size={16} strokeWidth={1.5} className="tile-icon" />
                  <div>
                    <div className="tile-label">Services</div>
                    <div className="tile-value">Wedding cars &amp; cab service</div>
                    <div className="tile-sub">Patna &amp; outstation routes</div>
                  </div>
                </div>
              </div>

              <div className="btn-row card-actions">
                <a
                  href={buildWhatsAppLink(
                    `Hello ${BRAND_INFO.owner} ji, I visited the Wedding Wheels Co. website and would like to enquire about a wedding car or cab booking.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={16} strokeWidth={1.5} />
                  <span>Chat on WhatsApp</span>
                </a>
                <a href={BRAND_INFO.phoneTel} className="btn-secondary">
                  <Phone size={16} strokeWidth={1.5} />
                  <span className="tabular">Call {BRAND_INFO.phoneRaw}</span>
                </a>
              </div>
            </div>

            <aside className="surface-card qr-card">
              <span className="qr-caption">Scan for WhatsApp</span>
              <div className="qr-frame">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="WhatsApp QR code for Kawish Areeb at Wedding Wheels Co."
                    className="qr-img"
                  />
                ) : (
                  <div className="qr-fallback">QR</div>
                )}
              </div>
              <span className="qr-owner">{BRAND_INFO.owner}</span>
              <span className="qr-phone tabular">{BRAND_INFO.phoneRaw}</span>
              <span className="qr-city">{BRAND_INFO.address}</span>
            </aside>
          </div>
        </section>
      )}
    </main>
  );
};
