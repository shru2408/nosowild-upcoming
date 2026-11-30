
// import Link from "next/link";
// import {
//   ArrowDown,
//   ArrowRight,
//   ArrowUpRight,
//   Compass,
//   Mountain,
//   TentTree,
//   Trees,
//   ShieldCheck,
//   Users,
//   Heart,
//   MapPin,
//   Clock,
// } from "lucide-react";

// import { Navbar } from "@/components/Navbar";
// import  Footer  from "@/components/Footer";

// const adventures = [
//   {
//     name: "Himalayan Escape",
//     location: "Himachal Pradesh",
//     duration: "5 Days / 4 Nights",
//     price: "₹12,999",
//     category: "Mountain Trek",
//     image:
//       "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     name: "Into The Wild",
//     location: "Uttarakhand",
//     duration: "3 Days / 2 Nights",
//     price: "₹6,499",
//     category: "Camping",
//     image:
//       "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     name: "The Great Outdoors",
//     location: "Kashmir",
//     duration: "6 Days / 5 Nights",
//     price: "₹18,999",
//     category: "Adventure Trek",
//     image:
//       "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
//   },
// ];

// const destinations = [
//   {
//     name: "Himachal",
//     image:
//       "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85",
//   },
//   {
//     name: "Uttarakhand",
//     image:
//       "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
//   },
//   {
//     name: "Kashmir",
//     image:
//       "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=85",
//   },
// ];

// export default function Home() {
//   return (
//     <>
//       <Navbar />

//       <main>
//         {/* HERO */}
//         <section className="hero">
//           <div className="hero-overlay" />

//           <div className="hero-content">
//             <span className="eyebrow hero-eyebrow">
//               <Compass size={15} />
//               CURATED OUTDOOR EXPERIENCES
//             </span>

//             <h1>
//               Find your
//               <br />
//               <em>wild.</em>
//             </h1>

//             <p>
//               Leave the ordinary behind.
//               <br />
//               Discover the extraordinary outdoors.
//             </p>

//             <div className="hero-actions">
//               <Link href="#adventures" className="button button-light">
//                 Explore Adventures <ArrowRight size={17} />
//               </Link>

//               <Link href="#about" className="text-link light-link">
//                 Discover Nosowild <ArrowUpRight size={17} />
//               </Link>
//             </div>
//           </div>

//           <div className="hero-bottom">
//             <span>ADVENTURE IS CALLING</span>
//             <Link href="#adventures" aria-label="Scroll to adventures">
//               <ArrowDown size={20} />
//             </Link>
//             <span>01 — 04</span>
//           </div>
//         </section>

//         {/* INTRO */}
//         <section className="intro section-padding">
//           <div className="intro-label">
//             <span className="eyebrow">THE NOSOWILD EXPERIENCE</span>
//           </div>

//           <div className="intro-content">
//             <h2>
//               More than a journey.
//               <br />
//               <em>A feeling that stays.</em>
//             </h2>

//             <p>
//               We create thoughtfully curated outdoor experiences
//               for those who seek more than just a destination.
//               From mountain trails to nights beneath the stars,
//               every journey is designed to bring you closer to nature.
//             </p>

//             <Link href="#about" className="text-link">
//               Our philosophy <ArrowRight size={17} />
//             </Link>
//           </div>
//         </section>

//         {/* ADVENTURES */}
//         <section id="adventures" className="adventures section-padding">
//           <div className="section-heading">
//             <div>
//               <span className="eyebrow">YOUR NEXT ESCAPE</span>
//               <h2>
//                 Choose your
//                 <br />
//                 <em>adventure.</em>
//               </h2>
//             </div>

//             <Link href="#contact" className="text-link">
//               View all experiences <ArrowRight size={17} />
//             </Link>
//           </div>

//           <div className="adventure-grid">
//             {adventures.map((trip, index) => (
//               <article className="adventure-card" key={trip.name}>
//                 <div
//                   className="adventure-image"
//                   style={{ backgroundImage: `url(${trip.image})` }}
//                 >
//                   <span className="trip-category">{trip.category}</span>
//                   <span className="trip-number">0{index + 1}</span>
//                 </div>

//                 <div className="adventure-info">
//                   <span className="trip-location">
//                     <MapPin size={14} /> {trip.location}
//                   </span>

//                   <h3>{trip.name}</h3>

//                   <div className="trip-meta">
//                     <span>
//                       <Clock size={14} /> {trip.duration}
//                     </span>
//                   </div>

//                   <div className="trip-bottom">
//                     <div>
//                       <small>Starting from</small>
//                       <strong>{trip.price}</strong>
//                     </div>

//                     <Link href="#contact" className="round-arrow">
//                       <ArrowUpRight size={20} />
//                     </Link>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* DESTINATIONS */}
//         <section id="destinations" className="destinations section-padding">
//           <div className="section-heading">
//             <div>
//               <span className="eyebrow">PLACES THAT MOVE YOU</span>
//               <h2>
//                 The world is
//                 <br />
//                 <em>your playground.</em>
//               </h2>
//             </div>
//           </div>

//           <div className="destination-grid">
//             {destinations.map((place) => (
//               <Link
//                 href="#adventures"
//                 className="destination-card"
//                 key={place.name}
//                 style={{ backgroundImage: `url(${place.image})` }}
//               >
//                 <div className="destination-overlay" />
//                 <div className="destination-content">
//                   <span>EXPLORE</span>
//                   <h3>{place.name}</h3>
//                   <ArrowUpRight size={22} />
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </section>

//         {/* ABOUT */}
//         <section id="about" className="about section-padding">
//           <div className="about-image">
//             <div className="about-image-inner" />
//             <div className="about-stamp">
//               <Mountain size={27} />
//               <span>GO BEYOND</span>
//             </div>
//           </div>

//           <div className="about-content">
//             <span className="eyebrow">A DIFFERENT KIND OF TRAVEL</span>

//             <h2>
//               Made for
//               <br />
//               <em>the untamed.</em>
//             </h2>

//             <p>
//               Nosowild was born from a simple belief:
//               the best moments in life happen when we
//               step outside our comfort zone.
//             </p>

//             <p>
//               We bring together adventure seekers,
//               nature lovers and curious souls through
//               meaningful outdoor experiences.
//             </p>

//             <Link href="#contact" className="button button-green">
//               Start your journey <ArrowRight size={17} />
//             </Link>
//           </div>
//         </section>

//         {/* WHY NOSOWILD */}
//         <section className="why section-padding">
//           <div className="why-heading">
//             <span className="eyebrow">THE NOSOWILD PROMISE</span>
//             <h2>
//               Adventure,
//               <br />
//               <em>with intention.</em>
//             </h2>
//           </div>

//           <div className="why-grid">
//             <div className="why-item">
//               <Mountain />
//               <h3>Curated Experiences</h3>
//               <p>Thoughtfully planned journeys beyond the usual tourist trails.</p>
//             </div>

//             <div className="why-item">
//               <ShieldCheck />
//               <h3>Safety First</h3>
//               <p>Responsible planning and experienced outdoor professionals.</p>
//             </div>

//             <div className="why-item">
//               <Users />
//               <h3>Meaningful Connections</h3>
//               <p>Meet people who share your curiosity and love for nature.</p>
//             </div>

//             <div className="why-item">
//               <Trees />
//               <h3>Respect For Nature</h3>
//               <p>Travel consciously and leave every place better than you found it.</p>
//             </div>
//           </div>
//         </section>

//         {/* CTA */}
//         <section id="contact" className="contact-cta">
//           <div className="cta-overlay" />

//           <div className="cta-content">
//             <span className="eyebrow">YOUR NEXT STORY STARTS HERE</span>
//             <h2>
//               The mountains
//               <br />
//               are <em>waiting.</em>
//             </h2>

//             <p>
//               Find your people. Find your trail.
//               Find your wild.
//             </p>

//             <Link
//               href="https://wa.me/91XXXXXXXXXX?text=Hi%20Nosowild%2C%20I%20want%20to%20know%20about%20your%20upcoming%20adventures."
//               target="_blank"
//               className="button button-light"
//             >
//               Enquire About Upcoming Trips <ArrowRight size={17} />
//             </Link>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </>
//   );
// }



"use client";

import { useEffect, useState } from "react";

const launchDate = new Date("2027-01-01T00:00:00+05:30").getTime();

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const difference = Math.max(0, launchDate - Date.now());

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function Home() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const remaining = launchDate - Date.now();

      if (remaining <= 0) {
        setLaunched(true);
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setTimeLeft(getTimeLeft());
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  // Replace with your actual WhatsApp number.
  // Include country code, without +, spaces or dashes.
  const whatsappNumber = "91XXXXXXXXXX";

  const whatsappMessage =
    "Hi Nosowild! I have a enquiry regarding upcoming trips. Please share more details.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <main className="coming-soon">

      {/* Navbar */}
      <header className="coming-soon-navbar">
        <a href="/" className="brand">
          <span>NOSOWILD</span>
        </a>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-enquiry"
        >
          Enquiry Now <span>↗</span>
        </a>
      </header>

      {/* Main Content */}
      <div className="coming-soon-content">

        <section className="coming-soon-text">
          <p className="eyebrow">
            A NEW ADVENTURE IS TAKING SHAPE
          </p>

          <h1>
            The wild
            <br />
            <span>is calling.</span>
          </h1>

          <p className="description">
            We're creating something extraordinary.
            <br />
            Our journey begins soon.
          </p>

          {/* Countdown */}
          <div className="countdown-section">
            <p className="countdown-heading">
              {launched
                ? "OUR JOURNEY BEGINS"
                : "OUR JOURNEY BEGINS IN"}
            </p>

            {launched ? (
              <h2 className="launched-message">
                The wait is over.
              </h2>
            ) : (
              <div className="countdown">
                <div className="countdown-item">
                  <span>{timeLeft.days}</span>
                  <small>Days</small>
                </div>

                <div className="countdown-item">
                  <span>
                    {String(timeLeft.hours).padStart(2, "0")}
                  </span>
                  <small>Hours</small>
                </div>

                <div className="countdown-item">
                  <span>
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </span>
                  <small>Minutes</small>
                </div>

                <div className="countdown-item">
                  <span>
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </span>
                  <small>Seconds</small>
                </div>
              </div>
            )}
          </div>

          {/* Coming Soon Badge */}
          <div className="coming-soon-label">
            <span className="pulse-dot" />
            COMING SOON
          </div>
        </section>

        {/* Footer */}
        <footer className="coming-soon-footer">

          <div className="footer-left">
            <h3>Have a travel enquiry?</h3>

            <a href="mailto:XXXXXXXXX@gmail.com">
              XXXXXXXXX@gmail.com
            </a>

            <a href="tel:+91XXXXXXXXXX">
              +91 XXXXXXXXXX
            </a>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="enquiry-button"
          >
            Enquiry Now <span>↗</span>
          </a>

          <div className="footer-copyright">
            © 2026 Nosowild Tours and Travel. All rights reserved.
          </div>

        </footer>
      </div>
    </main>
  );
}
