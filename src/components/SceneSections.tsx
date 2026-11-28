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
  STUDIO_MOODS,
  WEDDING_PACKAGES,
  buildWhatsAppLink,
  type StudioMoodId,
} from '../data/weddingData';

interface SceneSectionsProps {
  activeChapter: number;
  onSelectChapter: (idx: number) => void;
  studioMood: StudioMoodId;
  onChangeMood: (mood: StudioMoodId) => void;
}

export const SceneSections: React.FC<SceneSectionsProps> = ({
  activeChapter,
  onSelectChapter,
  studioMood,
  onChangeMood,
}) => {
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

  // Close drawer cleanly on Escape or chapter leave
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

  // Emil's blur-bridged micro-crossfade for state text swaps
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
  const selectedMoodObj = STUDIO_MOODS.find((m) => m.id === studioMood) ?? STUDIO_MOODS[0];

  const customInquiryHref = buildWhatsAppLink(
    `Hello ${BRAND_INFO.owner} ji,\nI would like to enquire about ${BRAND_INFO.name}.\n` +
      `Name: ${guestName || 'Guest'}\n` +
      `Occasion: ${occasion}\n` +
      `Preferred lighting/style: ${selectedMoodObj.name}\n` +
      `Date: ${eventDate || 'To be confirmed'}\n` +
      `Pickup area: ${pickupArea || 'Patna'}\n` +
      `Please share availability and tariff.`
  );

  return (
    <main className="stages-layer">
      {/* 01 · Arrival (Open Hero — calm negative space on left, photorealistic sedan on right) */}
      {activeChapter === 0 && (
        <section className="stage stage-hero" aria-label="Arrival">
          <div className="hero-editorial">
            <div className="sig-row">
              <span className="sig-line" />
              <span className="sig-text">{BRAND_INFO.subtitle}</span>
            </div>

            <h1 className="hero-headline">{CHAPTERS[0].headline}</h1>

            <p className="hero-lead">{CHAPTERS[0].subline}</p>

            <div className="btn-row">
              <button
                type="button"
                onClick={() => onSelectChapter(1)}
                className="btn-primary"
              >
                <span>Explore fleet</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => onSelectChapter(4)}
                className="btn-secondary"
              >
                <Phone size={16} strokeWidth={1.5} />
                <span className="tabular">{BRAND_INFO.phoneDisplay}</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 02 · Fleet & Packages (Full side-profile view + compact bottom occasion rail + expandable detail drawer) */}
      {activeChapter === 1 && (
        <section className="stage stage-fleet" aria-label="Fleet and packages">
          <div className="fleet-header">
            <div className="sig-row">
              <span className="sig-num tabular">{CHAPTERS[1].number}</span>
              <span className="sig-line" />
              <span className="sig-text">{CHAPTERS[1].label}</span>
            </div>
            <h2 className="section-title">{CHAPTERS[1].headline}</h2>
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

          {/* Slide-up Detail Drawer using Emil's --ease-drawer */}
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

      {/* 03 · Craft & Florals (Macro zoom onto hood florals + studio lighting + 4 craft highlights) */}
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

            {/* Studio lighting selector */}
            <div className="mood-row" role="group" aria-label="Studio lighting">
              {STUDIO_MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeMood(m.id)}
                  className={`mood-btn ${studioMood === m.id ? 'is-active' : ''}`}
                >
                  <span className="mood-dot" style={{ backgroundColor: m.swatchHex }} />
                  <span>{m.name}</span>
                </button>
              ))}
            </div>

            {/* 4 Poster Promises */}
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

      {/* 04 · Reserve (Sedan on left, crisp reservation builder on right) */}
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

      {/* 05 · Contact & Patna Studio */}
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
                    <div className="tile-label">Bookings</div>
                    <div className="tile-value">By prior reservation</div>
                    <div className="tile-sub">Patna & outstation routes</div>
                  </div>
                </div>
              </div>

              <div className="btn-row card-actions">
                <a
                  href={buildWhatsAppLink(
                    `Hello ${BRAND_INFO.owner} ji, I visited the Wedding Wheels Co. website and would like to enquire about a wedding sedan.`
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
