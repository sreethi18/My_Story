// Art-first portfolio for Sreethi Sasikumar
// Story-driven gallery with filters, hover overlays, and modal view.

import React, {
  useMemo,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import "./App.css";

// ---- Artwork Data ----
const ARTWORKS = [
  { id: 1, title: "Reflective Study", imageUrl: "/Drawings/Pic1.jpeg", category: "Early Revival", story: "Drawn during lockdown, rediscovering comfort in graphite lines and quiet moments." },
  { id: 2, title: "Melody of Solitude", imageUrl: "/Drawings/Pic2.jpeg", category: "Early Revival", story: "Blending music and mandala—sound and art that healed isolation." },
  { id: 3, title: "Grace and Faith", imageUrl: "/Drawings/Pic3.jpeg", category: "Early Revival", story: "Devotional calm; a return to patience and discipline." },
  { id: 4, title: "Innocent Eyes", imageUrl: "/Drawings/Pic4.jpeg", category: "Early Revival", story: "A soft pencil sketch exploring calm and curiosity through eyes." },
  { id: 5, title: "Back in Silence", imageUrl: "/Drawings/Pic5.jpeg", category: "Early Revival", story: "Minimal and introspective—rediscovering simplicity." },
  { id: 6, title: "Focus and Flow", imageUrl: "/Drawings/Pic6.jpeg", category: "Early Revival", story: "Experimenting with faces and expressions; control with every line." },
  { id: 7, title: "Rhythm of Calm", imageUrl: "/Drawings/Pic7.jpeg", category: "Early Revival", story: "One of the first colorful works—rhythm and life returning." },
  { id: 8, title: "My Little Book of Happy Things", imageUrl: "/Drawings/Pic8.jpeg", category: "Little Book", story: "A journal of tiny joys that kept my heart warm." },
  { id: 9, title: "Playful Panda", imageUrl: "/Drawings/Pic9.jpeg", category: "Recent", story: "A small dose of happiness on paper — gentle, funny, and full of love. Reminds me to never lose the childlike joy in creating simple things." },
  { id: 10, title: "Frizz and Flow", imageUrl: "/Drawings/Pic10.jpeg", category: "Recent", story: "A relaxed sketch of modern calm — wild curls, quiet thoughts, and a sip of peace in between busy days. Drawn in a flow of freedom and mood." },
  { id: 11, title: "Bold Confidence", imageUrl: "/Drawings/Pic11.jpeg", category: "Recent", story: "A playful experiment in exaggeration and attitude — celebrating individuality, humor, and the unapologetic energy of being yourself." },
  { id: 12, title: "Divine Dance", imageUrl: "/Drawings/Pic12.jpeg", category: "Recent", story: "He dances through my life, and I follow his rhythm — every step a reminder of faith, flow, and the beauty of letting go." },
  { id: 13, title: "Soul of Tradition", imageUrl: "/Drawings/Pic13.jpeg", category: "Recent", story: "Inspired by tribal art and vibrant heritage — a tribute to the beauty, elegance, and stories woven through colors and patterns." },
  { id: 14, title: "Elephant’s Trust", imageUrl: "/Drawings/Pic14.jpeg", category: "Recent", story: "A quiet moment of connection — capturing the calm strength and innocence of an elephant. To me, it symbolizes trust that doesn’t need words, only presence." },
  { id: 15, title: "Magic Within", imageUrl: "/Drawings/Pic15.jpeg", category: "Recent", story: "A reminder that strength and wonder often come from the most ordinary beginnings — drawn from one of my favorite stories of courage and friendship." },
  { id: 16, title: "Echo of Emotion", imageUrl: "/Drawings/Pic16.jpeg", category: "Recent", story: "A spontaneous sketch exploring how emotions can take shape — shock, energy, and humor all tangled in one frantic feathered scream." },
  { id: 17, title: "Owl of Wonder", imageUrl: "/Drawings/Pic17.jpeg", category: "Recent", story: "Curiosity and chaos together in one glance." },
  { id: 18, title: "Divinity", imageUrl: "/Drawings/Pic18.jpeg", category: "Recent", story: "Every brushstroke, every breath — guided by something higher. This piece reminds me that when I trust His timing, everything falls into place." },
  { id: 19, title: "Women", imageUrl: "/Drawings/Pic19.jpeg", category: "Recent", story: "She is not perfect — she is whole. And that wholeness is what makes her beautiful beyond measure." },
  { id: 20, title: "Freedom in Fragments", imageUrl: "/Drawings/Pic20.jpeg", category: "Recent", story: "She dreams of a life filled with light and love, but the weight of her mind keeps her grounded. This piece reflects that quiet battle — between who she is, and who she longs to be." },
  { id: 21, title: "Bloom within Armor", imageUrl: "/Drawings/Pic21.jpeg", category: "Recent", story: "A contrast of gentleness and power. Her thoughts bloom like petals, yet her form holds the sharpness of survival — strength shaped by every wound she’s endured" },
  { id: 22, title: "Silent Expression", imageUrl: "/Drawings/Pic22.jpeg", category: "Recent", story: "Subtle lines of contemplation and emotion flow through this portrait." },
  { id: 23, title: "Threads of Friendship", imageUrl: "/Drawings/Pic23.jpeg", category: "Recent", story: "A gift for my best friend - a reflection of the unbreakable thread between us. Through every fight and every joy, she remains my constant light." },
  { id: 24, title: "Rise of Color", imageUrl: "/Drawings/Pic24.jpeg", category: "Recent", story: "Vibrant contrast between light and dark—the cycle of emotion and renewal." },
  { id: 25, title: "Pieces of Me", imageUrl: "/Drawings/Pic25.jpeg", category: "Recent", story: "Cubist-inspired reflection—fragmented colors representing unity in chaos."},
  { id: 26, title: "Dreamer's Glow", imageUrl: "/Drawings/Pic26.jpeg", category: "Recent", story: "Warm tones meeting cosmic calm—portraying the serenity of dreaming." },
  { id: 27, title: "Scarlet Gaze", imageUrl: "/Drawings/Pic27.jpeg", category: "Recent", story: "A portrait of bold expression — confidence wrapped in color. The red hues mirror passion, strength, and a quiet defiance." },
  { id: 28, title: "Unseen Strength", imageUrl: "/Drawings/Pic28.jpeg", category: "Recent", story: "Hidden emotions behind closed eyes—a story of silent endurance." },
  { id: 29, title: "Moonlit Solitude", imageUrl: "/Drawings/Pic29.jpeg", category: "Recent", story: "Painted under midnight thoughts—peace in solitude under the moon." },
];

const CATEGORIES = ["All", "Early Revival", "Little Book", "Recent"];

// Scroll-appear hook for timeline cards
function useAppear() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) el.classList.add("appear");
        });
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return ARTWORKS;
    return ARTWORKS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const openAt = (index) => {
    setModalIndex(index);
    setModalOpen(true);
  };

  const closeModal = useCallback(() => setModalOpen(false), []);
  const next = useCallback(
    () => setModalIndex((i) => (i + 1) % filtered.length),
    [filtered.length]
  );
  const prev = useCallback(
    () => setModalIndex((i) => (i - 1 + filtered.length) % filtered.length),
    [filtered.length]
  );

  // Keyboard controls for modal
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen, closeModal, next, prev]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
  }, [modalOpen]);

  const current = filtered[modalIndex];

  return (
  <div className="app">
    {/* ✨ Add the star background here (right at the top) */}
    <div className="starry-bg"></div>

    {/* Story-first hero */}
    <header className="hero container">
      <p className="pretitle">I’m going to tell you the story of my passion…</p>

      <h1 className="gradient-text">Hi, I’m Sreethi Sasikumar</h1>

      <p className="tagline">Emotions in Colors • Stories in Strokes</p>
    </header>


      {/* Narrative flow */}
      <section className="flow-section">
        <div className="flow-item" ref={useAppear()}>
          <h2>Roots</h2>
          <p>
            When I was a kid, I drew simple little pictures for school. I wasn’t
            “an art person” yet—it was just something I did when needed.
          </p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>Spark</h2>
          <p>
            But everything changed in 8th grade. My parents enrolled me in an art class along with my friends. 
            Honestly, I joined only because my friends were going. But once I started drawing there, something clicked. 
            My teacher noticed my interest and told me I was doing really well — that’s when I realized I actually had a talent for art. 
            I started moving quickly through levels, excited to learn more each day..
          </p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>Pause</h2>
          <p>Then came high school — studies got busy, and I slowly stopped drawing. For a long time, I barely touched a pencil.</p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>Return</h2>
          <p>
            During COVID, things took a turn again. One of my friends, who is also an artist, used to send me pictures of her drawings. That inspired me to pick up my pencil once more.
            I began drawing again after years — slowly, I found that spark returning. I’ll always remember that time as my “early revival” phase.
          </p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>New Country</h2>
          <p>
            After COVID, normal life resumed. I went back to college, completed my bachelor’s degree, and 
            moved to the U.S. to pursue my master’s. Everything felt new — a new place, new people, new culture.
          </p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>The Work I Love</h2>
          <p>
            A few months later, I thought — why not share my passion with others? So I started teaching art to kids. 
            I made a small banner and posted it online. Only three kids joined at first, but I was overjoyed — even with three students, 
            I was getting to teach what I love. Slowly, their parents started recommending my classes to other parents, and more kids enrolled.
          </p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>Happiest Part</h2>
          <p>
            Now it’s been one and a half years since I started Sreethi’s Art Class, and I’ve had more than 30 kids enrolled in total. Some left, new ones joined, 
            but the journey has been incredible. 
            Seeing my students enjoy art — that’s one of the happiest parts of my life.
          </p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>My Little Book of Happy Things</h2>
          <p>
            As I taught, I also started reconnecting with my own art again. I was fascinated by all the art supplies available here in the U.S. — so many varieties and colors that made me feel like a little kid again. 
            I bought a sketchbook and labeled it “My Little Book of Happy Things.” Every time I felt low, stressed, or lost, 
            I’d open that book and start drawing or painting. It became my way to calm my heart and clear my mind.
          </p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>Finding Peace and Love</h2>
          <p>
            Even though my master’s studies keep me busy, I still draw whenever I can. Art has become more than a 
            hobby for me — it’s my space of peace, expression, and joy.
          </p>
        </div>
        <div className="flow-item" ref={useAppear()}>
          <h2>Dream Ahead</h2>
          <p>
            And one day, I dream of building my own Art School<strong>Sreethi’s Art School</strong> in India—a warm,
            a space filled with colors, creativity, and kindness, where I especially want to 
            create a group to teach special kids, helping them find happiness and expression through art.
          </p>
        </div>
      </section>

      {/* Category filters */}
      <nav className="category-filters container" aria-label="Artwork categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
            aria-pressed={selectedCategory === cat}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Gallery */}
      <section className="gallery container">
        {filtered.map((art, idx) => (
          <article key={art.id} className="artwork">
            <button
              className="artwork-image"
              style={{ backgroundImage: `url(${art.imageUrl})` }}
              onClick={() => openAt(idx)}
              aria-label={`${art.title} — ${art.category}`}
            >
              {/* Hidden lazy-loading image to help the browser cache background images */}
              <img
                src={art.imageUrl}
                alt=""
                loading="lazy"
                aria-hidden="true"
                style={{ display: "none" }}
              />
              <div className="artwork-overlay">
                <h3>{art.title}</h3>
                <p>{art.story}</p>
              </div>
            </button>
          </article>
        ))}
      </section>

      {/* Modal */}
      {modalOpen && current && (
         <div className="modal" onClick={closeModal} role="dialog" aria-modal="true">
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={closeModal} aria-label="Close">✕</button>

                {/* Scrollable area */}
                <div className="modal-body">
                   <img src={current.imageUrl} alt={current.title} />
                   <div className="meta">
                      <h2>{current.title}</h2>
                      <span className="category-label">{current.category}</span>
                      <p>{current.story}</p>
                   </div>
                </div>

                 {/* Stays visible */}
                 <div className="modal-actions">
                    <button onClick={prev} aria-label="Previous">← Prev</button>
                    <button onClick={next} aria-label="Next">Next →</button>
                 </div>
            </div>
          </div>
      )}


      <footer className="footer container">
        <p>Thanks for feeling my art.</p>
        <p>
          Contact:{" "}
          <a href="mailto:sreethisasikumar18@gmail.com">
            sreethisasikumar18@gmail.com
          </a>
        </p>
      </footer>
    </div>
  );
}
