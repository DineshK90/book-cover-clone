import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <h1>Always Judge a Book by its Cover</h1>

      <p className="subtitle">
        Some books win awards, some win our heart, and
        <br />
        others... only serve to confuse.
      </p>

      <nav className="hero-links">
        <a href="#">Recommend a book</a>
        <span> ~ </span>
        <a href="#">Get in Touch</a>
        <span> ~ </span>
        <a href="#">RSS</a>
      </nav>

      {/* SVG Wave */}
     <svg
  className="drip-svg"
  viewBox="0 0 1440 100"
  preserveAspectRatio="none"
>
  <rect x="0" y="0" width="1440" height="60" fill="#ffdd73" />

  <path
    d="
      M0 60
      Q20 90 40 60
      T80 60
      T120 60
      T160 60
      T200 60
      T240 60
      T280 60
      T320 60
      T360 60
      T400 60
      T440 60
      T480 60
      T520 60
      T560 60
      T600 60
      T640 60
      T680 60
      T720 60
      T760 60
      T800 60
      T840 60
      T880 60
      T920 60
      T960 60
      T1000 60
      T1040 60
      T1080 60
      T1120 60
      T1160 60
      T1200 60
      T1240 60
      T1280 60
      T1320 60
      T1360 60
      T1400 60
      T1440 60
      L1440 100
      L0 100
      Z
    "
    fill="#ffffff"
  />
</svg>

    </section>
  );
};

export default Hero;
