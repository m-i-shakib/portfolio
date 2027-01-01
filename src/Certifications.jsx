import { useEffect, useState } from "react";

const credentials = [
  {
    issuer: "Global Tech Assure",
    title: "Full Stack SQA Training",
    category: "Testing & Security",
  },
  {
    issuer: "Deloitte · Forage",
    title: "Data Analytics Job Simulation",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/16gxJ6SFejzghdMzG9lmRPCAoTxpKsgs2/view?usp=sharing",
  },
  {
    issuer: "HP LIFE",
    title: "Professional Networking for Career Growth",
    category: "Career Skills",
    url: "https://drive.google.com/file/d/1MLp73TJby00m8FL2LdTcrmuxthhm5g95/view?usp=sharing",
  },
  {
    issuer: "Simplilearn SkillUp",
    title: "Generative AI for Everyone",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/12k5td_qW47OysXBtfl1CUS9w-EGziFL_/view?usp=drive_link",
  },
  {
    issuer: "Cisco",
    title: "Data Analytics Essentials",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/1S7CIIVJy0ZpGhsHKRQCsPas3BTUlAluM/view?usp=drive_link",
  },
  {
    issuer: "Datacom · Forage",
    title: "Partnering with AI in the Workplace Job Simulation",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/1q0TZSsUe8eTbFVhjgm4SjfpSTaXmqqZU/view?usp=sharing",
  },
  {
    issuer: "Wadhwani Foundation",
    title: "JobReady Employability Skills – Basic Level",
    category: "Career Skills",
    url: "https://drive.google.com/file/d/1pmGq6da-EJrb4povvOgY5F_UVKSZNXdk/view?usp=sharing",
  },
  {
    issuer: "Simplilearn SkillUp",
    title: "Introduction to MS Excel",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/1szHXKQ0pmlZD-Ypt5H4Jm65dpmhXXmLz/view?usp=sharing",
  },
  {
    issuer: "Simplilearn SkillUp",
    title: "Trust and Security with Google Cloud",
    category: "Testing & Security",
    url: "https://drive.google.com/file/d/1EqIpcXsGp9pdZYNQvWKLFa5A0j1WYe-S/view?usp=sharing",
  },
  {
    issuer: "OPSWAT Academy",
    title: "Introduction to Critical Infrastructure Protection",
    category: "Testing & Security",
    url: "https://drive.google.com/file/d/1ICqL-K9_net5LVR6V8Q5XCGHOL6a10U6/view?usp=drive_link",
  },
  {
    issuer: "Wadhwani Foundation",
    title: "Skill Scorecard – 93%",
    category: "Career Skills",
    scorecard: true,
    url: "https://drive.google.com/file/d/1u3nj-ExEkz52BaLuss33_6iVV9IhMLV4/view?usp=sharing",
  },
  {
    issuer: "IBM SkillsBuild",
    title: "Generative AI Essentials: Using LLMs to Work with Data",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/1fbrKumBqzYdgiwDUKP6fFXQ8aQTaWZFx/view?usp=sharing",
  },
  {
    issuer: "Tata · Forage",
    title: "GenAI Powered Data Analytics Job Simulation",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/1IcjU_A8feTbWChAKSOE7h4iFYUwv8E1R/view?usp=sharing",
  },
  {
    issuer: "BCG X · Forage",
    title: "GenAI Job Simulation",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/1gJohKc0t9wuKO4TsaO5GWsjD2ujq_qZR/view?usp=sharing",
  },
  {
    issuer: "Forage",
    title: "Data Labeling Job Simulation",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/1FzftO37kwOfyj4V4faZ49M7D9gplGjVr/view?usp=sharing",
  },
  {
    issuer: "IBM SkillsBuild",
    title: "AI Practitioner: Ready to use AI",
    category: "AI & Data",
    url: "https://drive.google.com/file/d/1To1h_AnB3I0XIXSsR7wOqNraaBpaUom8/view?usp=sharing",
  },
];

const categories = ["All", ...new Set(credentials.map((item) => item.category))];
const certificateCount = credentials.filter((item) => !item.scorecard).length;

export default function Certifications() {
  const [category, setCategory] = useState("All");
  // The fragment can arrive before React mounts the section on a direct visit.
  useEffect(() => {
    if (window.location.hash === "#certifications") {
      document.getElementById("certifications")?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  const visible = credentials.filter(
    (item) => category === "All" || item.category === category,
  );

  return (
    <section className="certifications section-block" id="certifications" aria-labelledby="cert-title">
      <div className="section-title centered">
        <h2 id="cert-title">Certifications</h2>
        <p>{certificateCount} certificates · 1 skill scorecard</p>
      </div>

      <div className="cert-filters" role="group" aria-label="Filter certifications">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="cert-grid" aria-live="polite">
        {visible.map(({ issuer, title, url, scorecard }) => (
          <li key={title} className="cert-card">
            <span className="cert-issuer">{issuer}</span>
            <h3>{title}</h3>
            {url && (
              <a
                href={url}
                aria-label={`View ${scorecard ? "scorecard" : "certificate"} for ${title} (${issuer})`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {scorecard ? "View scorecard" : "View certificate"}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 13 13 3M4 3h9v9" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
