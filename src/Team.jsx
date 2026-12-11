import React, { useEffect } from "react";
import "./team.css";

const people = [
  {
    "name": "Hà Bích Loan",
    "role": "Delegation research",
    "bio": "Studies where business owners need to set a limit or approve a change before an automated task proceeds.",
    "image": "/team-portraits/ha-bich-loan.jpg"
  },
  {
    "name": "Lê Trung Vũ",
    "role": "Product engineering",
    "bio": "Builds the records that connect task scope, acceptance, and the evidence a reviewer needs.",
    "image": "/team-portraits/le-trung-vu.jpg"
  },
  {
    "name": "Võ Hồng Nhung",
    "role": "Review design",
    "bio": "Designs the handoff between the people authorizing work and those who accept the result.",
    "image": "/team-portraits/vo-hong-nhung.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  useEffect(() => {
    if (!window.location.hash.endsWith("#team")) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("team")?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team team-taskaccord" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Ho Chi Minh City, Vietnam</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the TaskAccord team</Heading>
          <p>Research into the people, limits, and evidence behind enterprise delegation.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team/">View the Team page</a></p>}
        <p className="portfolio-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
