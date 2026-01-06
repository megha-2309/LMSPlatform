
import { useEffect, useRef } from "react";
import { testimonialStyles } from "../assets/dummyStyles";
import testimonials from "../assets/dummyTestimonial";
import { MessageSquareQuote , CalendarDays, BadgeCheck} from "lucide-react";

const Testimonial = () => {
  const cardsRef = useRef([]);

  const isPointerDevice = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(pointer:fine)").matches;

  const onMouseMove = (e, el) => {
    if (!el || !isPointerDevice()) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const px = (x - 0.5) * 2;
    const py = (y - 0.5) * 2;

    const rx = -py * 10;
    const ry = px * 10;
    const tx = px * 8;
    const ty = py * 8;

    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0)`;

    const avatar = el.querySelector(".avatar-container");
    const quote = el.querySelector(".quote-icon");
    const badge = el.querySelector(".course-badge");

    if (avatar)
      avatar.style.transform = `translate3d(${tx * 0.3}px, ${ty * 0.3}px, 20px)`;

    if (quote && window.innerWidth >= 640)
      quote.style.transform = `translate3d(${tx * 0.5}px, ${ty * 0.5}px, 40px) rotate(${ry * 2}deg)`;

    if (badge)
      badge.style.transform = `translate3d(${tx * 0.2}px, ${ty * 0.2}px, 30px)`;
  };

  const onMouseLeave = (el) => {
    if (!el || !isPointerDevice()) return;

    el.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)";
    el.style.transition = "transform 600ms cubic-bezier(.23,1,.32,1)";

    const elements = [
      el.querySelector(".avatar-container"),
      el.querySelector(".quote-icon"),
      el.querySelector(".course-badge"),
    ];

    elements.forEach((item) => {
      if (item) {
        item.style.transform = "translate3d(0,0,0)";
        item.style.transition = "transform 600ms cubic-bezier(.23,1,.32,1)";
      }
    });

    setTimeout(() => {
      el.style.transition = "";
      elements.forEach((item) => item && (item.style.transition = ""));
    }, 650);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("card-visible");
            observer.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    cardsRef.current.forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`${testimonialStyles.star} ${
          i < rating
            ? testimonialStyles.starActive
            : testimonialStyles.starInactive
        }`}
        viewBox="0 0 24 24"
      >
        <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.595 0 9.748l8.332-1.73z" />
      </svg>
    ));

  return (
    <section className={testimonialStyles.section}>
      <div className={testimonialStyles.container}>
        <h2 className={testimonialStyles.title}>
          <span className={testimonialStyles.titleGradient}>
            Voices of Success
          </span>
        </h2>
        <p className={testimonialStyles.subtitle}>
          Discover how learners transformed their careers.
        </p>
      </div>

      <div className={testimonialStyles.grid}>
        {testimonials.map((t, i) => (
          <div
            key={t.id}
            className={testimonialStyles.cardWrapper}
            onMouseMove={(e) => onMouseMove(e, cardsRef.current[i])}
            onMouseLeave={() => onMouseLeave(cardsRef.current[i])}
          >
            <article
              ref={(el) => (cardsRef.current[i] = el)}
              className={testimonialStyles.card}
            >
              <div
                className={`${testimonialStyles.courseBadge} course-badge`}
              >
                {t.course}
              </div>

              <div
                className={`${testimonialStyles.quoteIcon} quote-icon`}
              >
                <MessageSquareQuote />
              </div>

              <div className={testimonialStyles.content}>
                <div
                  className={`${testimonialStyles.avatarContainer} avatar-container`}
                >
                  <img src={t.avatar} alt={t.name} />
                </div>

                <h3>{t.name}</h3>
                <p>{t.role}</p>

                <div className={testimonialStyles.starsContainer}>
                  {renderStars(t.rating)}
                </div>
              </div>

{/* message */}
 <blockquote className={testimonialStyles.message} >
    <span className={testimonialStyles.quoteMark} >"</span>
    {t.message}
  <span className={testimonialStyles.quoteMark} >
" </span>
 </blockquote>

 <div className={testimonialStyles.footer} >
  <div className={testimonialStyles.verified} >
   <BadgeCheck className={testimonialStyles.verifiedIcon} />
 <span>Verified Student</span>
  </div>

<div className={testimonialStyles.date}>
<CalendarDays  className={testimonialStyles.dateIcon}  />
<span>2025</span>
</div>

 </div>
          </article>
          </div>
        ))}
      </div>

<style jsx>{testimonialStyles.animations}</style>

    </section>
  );
};

export default Testimonial;
