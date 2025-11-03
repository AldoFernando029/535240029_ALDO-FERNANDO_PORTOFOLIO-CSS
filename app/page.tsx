"use client";

import "./page.css";

export default function Home() {
  return (
    <div className="portfolio-bg">
      {/* PROFILE HEADER */}
      <header className="profile-section">
        <div className="profile-card">
          <div className="profile-photo-frame">
            <img
              src="/images/profile/pas-photo.jpg"
              alt="Profile"
              className="profile-photo"
            />
          </div>
          <h2 className="profile-name">ALDO FERNANDO</h2>
          <p className="profile-role">Frontend Developer | UI Designer</p>
        </div>
      </header>

      {/* ABOUT */}
      <section className="section-card">
        <h2>Tentang Saya</h2>
        <p>
          Halo! Saya adalah mahasiswa Teknik Informatika yang memiliki minat besar
          di dunia pengembangan web dan desain UI/UX. Saya suka membuat tampilan
          yang bersih, modern, dan interaktif menggunakan teknologi seperti
          Next.js, React, dan Bootstrap.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section-card">
        <h2>Keahlian</h2>
        <div className="skills">
          {["HTML", "CSS", "JavaScript", "React", "Next.js", "Bootstrap"].map(
            (skill) => (
              <span key={skill} className="skill-badge">
                {skill}
              </span>
            )
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section-card">
        <h2>Kontak</h2>
        <div className="contact-links">
          {/* Email */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=aldofernando8000@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-blue"
          >
            Email Me
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/AldoFernando029"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark"
          >
            GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/aldo-fernando"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-lightblue"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © {new Date().getFullYear()} Aldo Fernando — Dibuat dengan Next.js & Bootstrap
      </footer>
    </div>
  );
}
