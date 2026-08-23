import { useState, type FormEvent } from "react";
import "./Contact.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <span className="section-eyebrow">
            GET IN TOUCH
          </span>

          <h1 className="contact-hero-title">
            We'd love to
            <span>hear from you.</span>
          </h1>

          <p className="contact-hero-description">
            Have a question about our products, your order, or
            anything else? Send us a message.
          </p>
        </div>
      </section>

      <section className="contact-section section">
        <div className="container contact-grid">
          <div className="contact-information">
            <span className="section-eyebrow">
              CONTACT US
            </span>

            <h2 className="section-title">
              Let's start
              <span>a conversation.</span>
            </h2>

            <p className="contact-intro">
              Our team is here to help with product questions,
              order support, and general enquiries.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail-label">
                  Email
                </span>

                <span>hello@example.com</span>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-label">
                  Phone
                </span>

                <span>+91 00000 00000</span>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-label">
                  Location
                </span>

                <span>India</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="contact-success">
                <span className="section-eyebrow">
                  MESSAGE RECEIVED
                </span>

                <h2>Thank you.</h2>

                <p>
                  Your message has been recorded. We'll get back
                  to you as soon as possible.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="contact-secondary-button"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="email">
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="subject">
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="How can we help?"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="message">
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell us how we can help..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="contact-submit-button"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;