"use client";

import React from "react";
import { CvData, CvSection } from "@/types/cv";

export interface JumpTarget {
  sectionId: string;
  focusSelector?: string;
}

interface A4SheetProps {
  data: CvData;
  sheetRef?: React.RefObject<HTMLElement | null>;
  onJumpToEditor: (target: JumpTarget) => void;
}

export default function A4Sheet({ data, sheetRef, onJumpToEditor }: A4SheetProps) {
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    const trigger = (e.target as HTMLElement).closest("[data-jump]") as HTMLElement | null;
    if (!trigger) return;

    const sectionId = trigger.getAttribute("data-jump");
    const focusSelector = trigger.getAttribute("data-focus") || undefined;
    if (sectionId) {
      onJumpToEditor({ sectionId, focusSelector });
    }
  };

  const renderContactLine = (items: Array<{ value: string; inputId: string }>) => {
    const validItems = items.filter((item) => item.value.trim().length > 0);
    if (validItems.length === 0) return null;

    return (
      <div className="cv-contact-line">
        {validItems.map((item, index) => (
          <React.Fragment key={item.inputId}>
            {index > 0 && <span className="cv-contact-sep">|</span>}
            <span
              data-jump="sec-profile"
              data-focus={`#${item.inputId}`}
              title="Klik untuk mengedit"
            >
              {item.value.trim()}
            </span>
          </React.Fragment>
        ))}
      </div>
    );
  };

  const line1Items = [
    { value: data.phone, inputId: "inp-phone" },
    { value: data.email, inputId: "inp-email" },
    { value: data.location, inputId: "inp-location" },
  ];

  const line2Items = [
    { value: data.linkedin, inputId: "inp-linkedin" },
    { value: data.github, inputId: "inp-github" },
  ];

  const renderSection = (section: CvSection) => {
    if (section.type === "profile") {
      return (
        <React.Fragment key={section.id}>
          <header className="cv-header">
            <div
              className="cv-name"
              data-jump={section.id}
              data-focus="#inp-name"
              title="Klik untuk mengedit nama"
            >
              {data.name}
            </div>
            {renderContactLine(line1Items)}
            {renderContactLine(line2Items)}
          </header>

          {data.summary.trim() && (
            <section
              className="cv-summary"
              data-jump={section.id}
              data-focus="#inp-summary"
              title="Klik untuk mengedit ringkasan"
            >
              <p>{data.summary.trim()}</p>
            </section>
          )}
        </React.Fragment>
      );
    }

    if (section.type === "experience") {
      const hasExperiences = data.experiences.some(
        (exp) =>
          exp.company.trim() ||
          exp.role.trim() ||
          exp.period.trim() ||
          exp.location.trim() ||
          exp.bullets.some((b) => b.trim())
      );
      if (!hasExperiences) return null;

      return (
        <section key={section.id} className="cv-section">
          <h2
            className="cv-section-title"
            data-jump={section.id}
            data-focus={`#inp-title-${section.id}`}
            title="Klik untuk mengedit nama section"
          >
            {section.title || "Pengalaman"}
          </h2>
          {data.experiences.map((exp, idx) => {
            const cleanedBullets = exp.bullets.map((b) => b.trim()).filter(Boolean);
            return (
              <div
                key={`exp-${idx}`}
                className="cv-entry"
                data-jump={section.id}
                data-focus={`#exp-card-${idx}`}
                title="Klik untuk mengedit pengalaman ini"
              >
                <div className="cv-entry-head">
                  <span className="cv-entry-title">{exp.company}</span>
                  <span className="cv-entry-period">{exp.period}</span>
                </div>
                <div className="cv-entry-sub">
                  <span className="cv-role">{exp.role}</span>
                  <span className="cv-location">{exp.location}</span>
                </div>
                {cleanedBullets.length > 0 && (
                  <ul className="cv-bullets">
                    {cleanedBullets.map((bullet, bIdx) => (
                      <li key={`exp-${idx}-b-${bIdx}`}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </section>
      );
    }

    if (section.type === "projects") {
      const hasProjects = data.projects.some(
        (proj) =>
          proj.title.trim() ||
          proj.period.trim() ||
          proj.bullets.some((b) => b.trim())
      );
      if (!hasProjects) return null;

      return (
        <section key={section.id} className="cv-section">
          <h2
            className="cv-section-title"
            data-jump={section.id}
            data-focus={`#inp-title-${section.id}`}
            title="Klik untuk mengedit nama section"
          >
            {section.title || "Proyek Portofolio"}
          </h2>
          {data.projects.map((proj, idx) => {
            const cleanedBullets = proj.bullets.map((b) => b.trim()).filter(Boolean);
            return (
              <div
                key={`proj-${idx}`}
                className="cv-entry"
                data-jump={section.id}
                data-focus={`#proj-card-${idx}`}
                title="Klik untuk mengedit proyek ini"
              >
                <div className="cv-entry-head">
                  <span className="cv-entry-title">{proj.title}</span>
                  <span className="cv-entry-period">{proj.period}</span>
                </div>
                {cleanedBullets.length > 0 && (
                  <ul className="cv-bullets">
                    {cleanedBullets.map((bullet, bIdx) => (
                      <li key={`proj-${idx}-b-${bIdx}`}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </section>
      );
    }

    if (section.type === "education") {
      const hasEducation = data.education.some(
        (edu) =>
          edu.institution.trim() ||
          edu.degree.trim() ||
          edu.period.trim() ||
          edu.location.trim()
      );
      if (!hasEducation) return null;

      return (
        <section key={section.id} className="cv-section">
          <h2
            className="cv-section-title"
            data-jump={section.id}
            data-focus={`#inp-title-${section.id}`}
            title="Klik untuk mengedit nama section"
          >
            {section.title || "Pendidikan"}
          </h2>
          {data.education.map((edu, idx) => (
            <div
              key={`edu-${idx}`}
              className="cv-entry"
              data-jump={section.id}
              data-focus={`#edu-card-${idx}`}
              title="Klik untuk mengedit pendidikan ini"
            >
              <div className="cv-entry-head">
                <span className="cv-entry-title">{edu.institution}</span>
                <span className="cv-entry-period">{edu.period}</span>
              </div>
              <div className="cv-entry-sub">
                <span>{edu.degree}</span>
                <span className="cv-location">{edu.location}</span>
              </div>
            </div>
          ))}
        </section>
      );
    }

    if (section.type === "skills") {
      const validSkills = data.skills.filter(
        (sk) => sk.category.trim().length > 0 || sk.items.trim().length > 0
      );
      if (validSkills.length === 0) return null;

      return (
        <section key={section.id} className="cv-section">
          <h2
            className="cv-section-title"
            data-jump={section.id}
            data-focus={`#inp-title-${section.id}`}
            title="Klik untuk mengedit nama section"
          >
            {section.title || "Keahlian"}
          </h2>
          {validSkills.map((sk, idx) => (
            <div
              key={`skill-${idx}`}
              className="cv-skill-row"
              data-jump={section.id}
              data-focus={`#skill-card-${idx}`}
              title="Klik untuk mengedit keahlian ini"
            >
              <span className="cv-skill-cat">{sk.category}:</span>{" "}
              <span>{sk.items}</span>
            </div>
          ))}
        </section>
      );
    }

    // Custom section
    const customList = data.customEntries[section.id] || [];
    const hasCustom = customList.some(
      (item) =>
        item.title.trim() ||
        item.subtitle.trim() ||
        item.location.trim() ||
        item.period.trim() ||
        item.bullets.some((b) => b.trim())
    );
    if (!hasCustom) return null;

    return (
      <section key={section.id} className="cv-section">
        <h2
          className="cv-section-title"
          data-jump={section.id}
          data-focus={`#inp-title-${section.id}`}
          title="Klik untuk mengedit nama section"
        >
          {section.title || "Section Baru"}
        </h2>
        {customList.map((entry, idx) => {
          const cleanedBullets = entry.bullets.map((b) => b.trim()).filter(Boolean);
          return (
            <div
              key={`${section.id}-${idx}`}
              className="cv-entry"
              data-jump={section.id}
              data-focus={`#${section.id}-card-${idx}`}
              title="Klik untuk mengedit item ini"
            >
              {(entry.title.trim() || entry.period.trim()) && (
                <div className="cv-entry-head">
                  <span className="cv-entry-title">{entry.title}</span>
                  <span className="cv-entry-period">{entry.period}</span>
                </div>
              )}
              {(entry.subtitle.trim() || entry.location.trim()) && (
                <div className="cv-entry-sub">
                  <span className="cv-role">{entry.subtitle}</span>
                  <span className="cv-location">{entry.location}</span>
                </div>
              )}
              {cleanedBullets.length > 0 && (
                <ul className="cv-bullets">
                  {cleanedBullets.map((bullet, bIdx) => (
                    <li key={`${section.id}-${idx}-b-${bIdx}`}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </section>
    );
  };

  return (
    <article
      ref={sheetRef}
      id="cvPreview"
      className="a4-sheet"
      aria-label="Pratinjau CV ATS A4"
      onClick={handleClick}
    >
      <table className="print-layout-table">
        <thead>
          <tr>
            <td>
              <div className="print-page-spacer" />
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{data.sections.map((section) => renderSection(section))}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>
              <div className="print-page-spacer" />
            </td>
          </tr>
        </tfoot>
      </table>
    </article>
  );
}