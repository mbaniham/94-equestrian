"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
    event.currentTarget.reset();
  }
  return (
    <main className="website">

     

      <section className="hero">

        <div className="hero-image">
          <Image
            src="/hero-horse.png"
            alt="94 Equestrian - Horse Riding Academy"
            width={1648}
            height={928}
            priority
            sizes="100vw"
          />

          <a
            href="#booking"
            className="image-booking-link"
            aria-label="Book your experience"
          />
        </div>

           </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="about-content">
          <span className="section-label">DISCOVER OUR WORLD</span>

          <h2>
            WHERE PASSION
            <br />
            MEETS <span>EXCELLENCE</span>
          </h2>

          <p>
            At 94 Equestrian, we believe that horse riding is more than a sport.
            It is a connection built on trust, discipline, and passion.
            Our stable offers a welcoming environment where riders and horses
            grow together.
          </p>

          <a href="#training" className="about-button">
            DISCOVER MORE <span>↗</span>
          </a>
        </div>

        <div className="about-decoration">
  <Image
    src="/94-equestrian-horse-emblem.png"
    alt="94 Equestrian Gold Horse Emblem"
    width={300}
    height={300}
    className="about-horse-logo"
  />

  <span>94</span>
  <small>EQUESTRIAN</small>

  
</div>
        <div className="about-gold-curves" aria-hidden="true"></div>
      </section>

      {/* ABOUT DETAILS SECTION */}
<section className="about-details" id="about-more">
  <div className="about-details-content">
    <span className="section-label">MORE ABOUT US</span>

    <h2>
      OUR PASSION.
      <br />
      <span>OUR PURPOSE.</span>
    </h2>

    <p>
      At 94 Equestrian, we are dedicated to creating a special
      experience for every rider. Through professional guidance,
      care, and a love for horses, we make every journey memorable.
    </p>
  </div>
</section>

{/* TRAINING SECTION */}
<section className="training-section" id="training">
  <div className="training-heading">
    <span className="section-label">REFINE YOUR SKILLS</span>

    <h2>
      THE ART OF
      <br />
      <span>HORSE RIDING</span>
    </h2>

    <p>
      Discover our training programs, designed to develop
      confidence, connection, and excellence between riders and horses.
    </p>
  </div>
</section>

{/* OUR HORSES SECTION */}
<section className="horses-section" id="horses">

  <div className="horses-heading">
    <span className="section-label">MEET OUR COMPANIONS</span>

    <h2>
      OUR
      <br />
      <span>HORSES</span>
    </h2>

    <p>
      Every horse has its own character, spirit, and story.
      Discover the beautiful companions who make 94 Equestrian special.
    </p>
  </div>

  <div className="horses-gallery">

    <div className="horse-card">
      <div className="horse-image">
        <Image
          src="/horse-1.jpg"
          alt="94 Equestrian Horse One"
          width={600}
          height={750}
        />
      </div>
      <div className="horse-info">
        <span>01 / OUR HORSES</span>
        <h3>Meet Our Horses</h3>
      </div>
    </div>

    <div className="horse-card">
      <div className="horse-image">
        <Image
          src="/horse-2.jpg"
          alt="94 Equestrian Horse Two"
          width={600}
          height={750}
        />
      </div>
      <div className="horse-info">
        <span>02 / OUR HORSES</span>
        <h3>Discover Their Spirit</h3>
      </div>
    </div>

    <div className="horse-card">
      <div className="horse-image">
        <Image
          src="/horse-3.jpg"
          alt="94 Equestrian Horse Three"
          width={600}
          height={750}
        />
      </div>
      <div className="horse-info">
        <span>03 / OUR HORSES</span>
        <h3>Elegance & Strength</h3>
      </div>
    </div>

  </div>

</section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-heading">
          <span className="section-label">WE WOULD LOVE TO HEAR FROM YOU</span>

          <h2>
            GET IN
            <br />
            <span>TOUCH</span>
          </h2>

          <p>
            Whether you are ready to begin your riding journey
            or simply have a question, we are here to help.
          </p>
        </div>

        <div className="contact-container" id="booking">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fullName">FULL NAME</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">EMAIL ADDRESS</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email address"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">PHONE NUMBER</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Your phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">SUBJECT</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What is your inquiry about?"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">YOUR MESSAGE</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us how we can help you..."
                rows={6}
                required
              />
            </div>

           <button type="submit" className="contact-button">
  SEND MESSAGE <span>↗</span>
</button>

{isSubmitted && (
  <p className="success-message">
    Thank you! Your message has been received.
  </p>
)}
          </form>
        </div>
      </section>

    </main>
  );
}