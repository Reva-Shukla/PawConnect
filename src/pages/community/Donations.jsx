import { useState } from 'react'
import { ArrowRight, Info } from 'lucide-react'
import CommunityBackButton from '../../components/CommunityBackButton'
import PawPatternBackground from '../../components/PawPatternBackground'
import donationQR from '../../assets/donationQR.jpeg';
import './Donations.css'

const DONATION_AMOUNTS = [100, 250, 500, 1000, 2500]

const IMPACT_ITEMS = [
  { amount: '₹100', text: 'Helps provide food' },
  { amount: '₹500', text: 'Supports vaccinations and medical care' },
  { amount: '₹1,000', text: 'Helps provide shelter and daily care' },
  { amount: '₹2,500', text: 'Supports recovery and rehabilitation' },
]

function formatAmount(amount) {
  return Number(amount || 0).toLocaleString('en-IN')
}

export default function Donations() {
  const [selectedAmount, setSelectedAmount] = useState(500)
  const [customAmount, setCustomAmount] = useState('')
  const [formSubmitted, setFormSubmitted] = useState(false)

  const isCustomAmount = selectedAmount === 'custom'
  const displayAmount = isCustomAmount ? customAmount : selectedAmount

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount)
    if (amount !== 'custom') {
      setCustomAmount('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormSubmitted(true)
  }

  return (
    <PawPatternBackground
      intensity="adoption"
      className="paw-pattern--butter"
    >
      <div className="donations-page">
        <CommunityBackButton label="Gallery" fallbackPath="/community/gallery" />
        <div className="donations-container">
        <header className="donations-header">
          <span className="paw-kicker paw-kicker--coral">Community Giving</span>
          <h1>
            Help Us Give Them a <span className="paw-accent">Better Tomorrow</span>
          </h1>
          <p className="paw-lead">
            Your support helps shelters provide food, medical care, vaccinations, safe shelter,
            and rehabilitation for animals waiting for a fresh start.
          </p>
        </header>

        <div className="donations-main-grid">
          <section className="donation-panel" aria-labelledby="donation-form-title">
            <div className="panel-heading">
              <div>
                <span className="paw-kicker paw-kicker--lavender">Record a Pledge</span>
                <h2 id="donation-form-title">Choose your pledge</h2>
              </div>
            </div>

            <div className="donation-pledge-notice" role="note">
              <Info size={16} strokeWidth={2.1} aria-hidden="true" />
              <span>
                This form records a donation pledge in your browser only — no live payment is processed.
              </span>
            </div>

            <div className="amount-options" aria-label="Donation amount">
              {DONATION_AMOUNTS.map((amount) => (
                <button
                  className={`amount-option ${selectedAmount === amount ? 'amount-option--active' : ''}`}
                  key={amount}
                  onClick={() => handleAmountSelect(amount)}
                  type="button"
                  aria-pressed={selectedAmount === amount}
                >
                  ₹{formatAmount(amount)}
                </button>
              ))}
              <button
                className={`amount-option ${isCustomAmount ? 'amount-option--active' : ''}`}
                onClick={() => handleAmountSelect('custom')}
                type="button"
                aria-pressed={isCustomAmount}
              >
                Custom amount
              </button>
            </div>

            <form className="donation-form" onSubmit={handleSubmit}>
              <div className="selected-gift" aria-live="polite">
                <span>Selected pledge</span>
                <strong>{displayAmount ? `₹${formatAmount(displayAmount)}` : 'Choose an amount'}</strong>
              </div>

              {isCustomAmount && (
                <label className="donation-field">
                  Custom amount
                  <div className="input-with-prefix">
                    <span>₹</span>
                    <input
                      type="number"
                      min="1"
                      value={customAmount}
                      onChange={(event) => setCustomAmount(event.target.value)}
                      placeholder="Enter an amount"
                      required
                    />
                  </div>
                </label>
              )}

              <div className="donation-field-row">
                <label className="donation-field">
                  Your name
                  <input type="text" name="name" placeholder="Enter your name" required />
                </label>
                <label className="donation-field">
                  Email address
                  <input type="email" name="email" placeholder="you@example.com" required />
                </label>
              </div>

              <label className="donation-field">
                A message (optional)
                <textarea name="message" rows="3" placeholder="Leave a note for the shelter community" />
              </label>

              <button className="paw-btn paw-btn--primary donate-button" type="submit">
                <span>Record Donation Pledge</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              {formSubmitted && (
                <div className="donation-success" role="status">
                  <strong>Donation pledge recorded</strong>
                  <span>
                    Thank you for pledging your support to PawConnect. No payment was processed — online payment integration is coming soon.
                  </span>
                </div>
              )}
            </form>
          </section>

          <aside className="upi-panel" aria-labelledby="upi-title">
            <span className="paw-kicker paw-kicker--lavender">Preview Only</span>
            <h2 id="upi-title">UPI QR Preview</h2>
            <p>Live UPI checkout is not active yet. No payment is processed on this page.</p>
            <div className="demo-qr">
              <img
                src={donationQR}
                alt="Preview QR code layout for future PawConnect UPI donations"
                className="donation-qr-image"
              />
            </div>
            <span className="qr-label">
              Sample preview only — payment gateway integration is pending.
            </span>
          </aside>
        </div>

        <section className="impact-section" aria-labelledby="impact-title">
          <div className="section-heading">
            <span className="paw-kicker">Small Gifts, Big Hearts</span>
            <h2 id="impact-title">How Your Pledge Helps</h2>
            <p className="paw-lead">Every contribution can help create a safer, kinder day for an animal in need.</p>
          </div>
          <div className="impact-grid">
            {IMPACT_ITEMS.map((item) => (
              <article className="impact-card" key={item.amount}>
                <div>
                  <strong>{item.amount}</strong>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="transparency-note" aria-label="Donation transparency">
          <div>
            <h2>Support with confidence</h2>
            <p>Donations support the animals and shelters listed on PawConnect. We will share payment details here when our donation integration is ready.</p>
          </div>
        </section>
        </div>
      </div>
    </PawPatternBackground>
  )
}
