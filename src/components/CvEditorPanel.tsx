"use client";

import React, { useState } from "react";
import { CvData, CvSection, CustomEntryItem } from "@/types/cv";

interface CvEditorPanelProps {
  data: CvData;
  widthPx: number;
  isMobileHidden: boolean;
  saveStatus: string;
  wordCount: number;
  onChangeData: (next: CvData) => void;
}

const INPUT_CLASS =
  "w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15";

const TEXTAREA_CLASS = `${INPUT_CLASS} resize-y min-h-[68px] leading-relaxed`;

const ITEM_CARD_CLASS =
  "border border-slate-200/90 rounded-lg p-3 bg-slate-50/75 flex flex-col gap-2.5 transition-colors hover:border-slate-300";

const MINI_BTN_CLASS =
  "px-2 py-1 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-35 active:scale-[0.98] cursor-pointer transition-all";

const ADD_BTN_CLASS =
  "self-start px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 hover:border-blue-600/40 hover:text-blue-700 active:scale-[0.98] cursor-pointer transition-all";

const DELETE_BTN_CLASS =
  "px-2 py-1 text-xs font-medium rounded-md border border-red-200/80 bg-red-50/70 text-red-600 hover:bg-red-100 active:scale-[0.98] cursor-pointer transition-all";

export default function CvEditorPanel({
  data,
  widthPx,
  isMobileHidden,
  saveStatus,
  wordCount,
  onChangeData,
}: CvEditorPanelProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "sec-profile": true,
    "sec-exp": true,
    "sec-proj": true,
    "sec-edu": true,
    "sec-skills": true,
  });

  const isSectionOpen = (id: string) => openSections[id] ?? true;

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !(prev[id] ?? true) }));
  };

  const updateField = <K extends keyof CvData>(key: K, value: CvData[K]) => {
    onChangeData({ ...data, [key]: value });
  };

  const updateSectionTitle = (sectionId: string, newTitle: string) => {
    const nextSections = data.sections.map((sec) =>
      sec.id === sectionId ? { ...sec, title: newTitle } : sec
    );
    updateField("sections", nextSections);
  };

  const moveSection = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= data.sections.length) return;
    const nextSections = [...data.sections];
    const temp = nextSections[idx];
    nextSections[idx] = nextSections[target];
    nextSections[target] = temp;
    updateField("sections", nextSections);
  };

  const addCustomSection = () => {
    const id = `sec-custom-${Date.now()}`;
    const newSection: CvSection = {
      id,
      type: "custom",
      title: "Sertifikasi & Penghargaan",
    };
    const initialEntry: CustomEntryItem = {
      title: "",
      subtitle: "",
      location: "",
      period: "",
      bullets: [""],
    };

    onChangeData({
      ...data,
      sections: [...data.sections, newSection],
      customEntries: {
        ...data.customEntries,
        [id]: [initialEntry],
      },
    });
    setOpenSections((prev) => ({ ...prev, [id]: true }));
  };

  const removeCustomSection = (sectionId: string) => {
    const nextSections = data.sections.filter((sec) => sec.id !== sectionId);
    const nextCustomEntries = { ...data.customEntries };
    delete nextCustomEntries[sectionId];
    onChangeData({
      ...data,
      sections: nextSections,
      customEntries: nextCustomEntries,
    });
  };

  // --- Built-in helpers ---
  const updateExperience = (
    idx: number,
    field: "company" | "role" | "location" | "period",
    value: string
  ) => {
    const next = data.experiences.map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    updateField("experiences", next);
  };

  const updateExperienceBullets = (idx: number, rawText: string) => {
    const next = data.experiences.map((item, i) =>
      i === idx ? { ...item, bullets: rawText.split("\n") } : item
    );
    updateField("experiences", next);
  };

  const addExperience = () => {
    updateField("experiences", [
      ...data.experiences,
      { company: "", role: "", location: "", period: "", bullets: [""] },
    ]);
  };

  const updateProject = (idx: number, field: "title" | "period", value: string) => {
    const next = data.projects.map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    updateField("projects", next);
  };

  const updateProjectBullets = (idx: number, rawText: string) => {
    const next = data.projects.map((item, i) =>
      i === idx ? { ...item, bullets: rawText.split("\n") } : item
    );
    updateField("projects", next);
  };

  const addProject = () => {
    updateField("projects", [...data.projects, { title: "", period: "", bullets: [""] }]);
  };

  const updateEducation = (
    idx: number,
    field: "institution" | "degree" | "location" | "period",
    value: string
  ) => {
    const next = data.education.map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    updateField("education", next);
  };

  const addEducation = () => {
    updateField("education", [
      ...data.education,
      { institution: "", degree: "", location: "", period: "" },
    ]);
  };

  const updateSkill = (idx: number, field: "category" | "items", value: string) => {
    const next = data.skills.map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    updateField("skills", next);
  };

  const addSkill = () => {
    updateField("skills", [...data.skills, { category: "", items: "" }]);
  };

  const removeItem = (
    listKey: "experiences" | "projects" | "education" | "skills",
    idx: number
  ) => {
    const next = data[listKey].filter((_, i) => i !== idx);
    updateField(listKey, next as CvData[typeof listKey]);
  };

  const moveItem = (
    listKey: "experiences" | "projects",
    idx: number,
    delta: -1 | 1
  ) => {
    const target = idx + delta;
    const list = data[listKey];
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const temp = next[idx];
    next[idx] = next[target];
    next[target] = temp;
    updateField(listKey, next as CvData[typeof listKey]);
  };

  // --- Custom section entry helpers ---
  const getCustomEntries = (sectionId: string): CustomEntryItem[] =>
    data.customEntries[sectionId] || [];

  const updateCustomEntry = (
    sectionId: string,
    idx: number,
    field: "title" | "subtitle" | "location" | "period",
    value: string
  ) => {
    const list = getCustomEntries(sectionId);
    const next = list.map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    updateField("customEntries", { ...data.customEntries, [sectionId]: next });
  };

  const updateCustomEntryBullets = (
    sectionId: string,
    idx: number,
    rawText: string
  ) => {
    const list = getCustomEntries(sectionId);
    const next = list.map((item, i) =>
      i === idx ? { ...item, bullets: rawText.split("\n") } : item
    );
    updateField("customEntries", { ...data.customEntries, [sectionId]: next });
  };

  const addCustomEntry = (sectionId: string) => {
    const list = getCustomEntries(sectionId);
    updateField("customEntries", {
      ...data.customEntries,
      [sectionId]: [
        ...list,
        { title: "", subtitle: "", location: "", period: "", bullets: [""] },
      ],
    });
  };

  const removeCustomEntry = (sectionId: string, idx: number) => {
    const next = getCustomEntries(sectionId).filter((_, i) => i !== idx);
    updateField("customEntries", { ...data.customEntries, [sectionId]: next });
  };

  const moveCustomEntry = (sectionId: string, idx: number, delta: -1 | 1) => {
    const list = getCustomEntries(sectionId);
    const target = idx + delta;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const temp = next[idx];
    next[idx] = next[target];
    next[target] = temp;
    updateField("customEntries", { ...data.customEntries, [sectionId]: next });
  };

  const renderSectionBody = (section: CvSection) => {
    if (section.type === "profile") {
      return (
        <>
          <div className="flex flex-col gap-1">
            <label htmlFor="inp-name" className="text-xs font-medium text-slate-600">
              Nama Lengkap
            </label>
            <input
              id="inp-name"
              type="text"
              value={data.name}
              onChange={(e) => updateField("name", e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
            <div className="flex flex-col gap-1">
              <label htmlFor="inp-phone" className="text-xs font-medium text-slate-600">
                No. Telepon / WhatsApp
              </label>
              <input
                id="inp-phone"
                type="text"
                value={data.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="inp-email" className="text-xs font-medium text-slate-600">
                Email
              </label>
              <input
                id="inp-email"
                type="text"
                value={data.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="inp-location" className="text-xs font-medium text-slate-600">
              Domisili / Lokasi
            </label>
            <input
              id="inp-location"
              type="text"
              value={data.location}
              onChange={(e) => updateField("location", e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
            <div className="flex flex-col gap-1">
              <label htmlFor="inp-linkedin" className="text-xs font-medium text-slate-600">
                LinkedIn
              </label>
              <input
                id="inp-linkedin"
                type="text"
                value={data.linkedin}
                onChange={(e) => updateField("linkedin", e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="inp-github" className="text-xs font-medium text-slate-600">
                GitHub / Portofolio
              </label>
              <input
                id="inp-github"
                type="text"
                value={data.github}
                onChange={(e) => updateField("github", e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="inp-summary" className="text-xs font-medium text-slate-600">
              Ringkasan Profesional (Summary)
            </label>
            <textarea
              id="inp-summary"
              rows={4}
              value={data.summary}
              onChange={(e) => updateField("summary", e.target.value)}
              className={TEXTAREA_CLASS}
            />
          </div>
        </>
      );
    }

    if (section.type === "experience") {
      return (
        <>
          <div className="flex flex-col gap-2.5">
            {data.experiences.map((exp, idx) => (
              <div
                key={`exp-editor-${idx}`}
                id={`exp-card-${idx}`}
                className={ITEM_CARD_CLASS}
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                  <span className="text-xs font-semibold text-blue-600">
                    Pengalaman #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItem("experiences", idx, -1)}
                      className={MINI_BTN_CLASS}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.experiences.length - 1}
                      onClick={() => moveItem("experiences", idx, 1)}
                      className={MINI_BTN_CLASS}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem("experiences", idx)}
                      className={DELETE_BTN_CLASS}
                    >
                      Hapus
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">
                      Instansi / Perusahaan
                    </label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateExperience(idx, "company", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">Periode</label>
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) => updateExperience(idx, "period", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">Posisi / Peran</label>
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) => updateExperience(idx, "role", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">Lokasi</label>
                    <input
                      type="text"
                      value={exp.location}
                      onChange={(e) => updateExperience(idx, "location", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Poin Pencapaian &amp; Tanggung Jawab (1 baris = 1 bullet)
                  </label>
                  <textarea
                    rows={3}
                    value={exp.bullets.join("\n")}
                    onChange={(e) => updateExperienceBullets(idx, e.target.value)}
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            ))}
          </div>

          <button type="button" onClick={addExperience} className={ADD_BTN_CLASS}>
            + Tambah Pengalaman
          </button>
        </>
      );
    }

    if (section.type === "projects") {
      return (
        <>
          <div className="flex flex-col gap-2.5">
            {data.projects.map((proj, idx) => (
              <div
                key={`proj-editor-${idx}`}
                id={`proj-card-${idx}`}
                className={ITEM_CARD_CLASS}
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                  <span className="text-xs font-semibold text-blue-600">
                    Proyek #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItem("projects", idx, -1)}
                      className={MINI_BTN_CLASS}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.projects.length - 1}
                      onClick={() => moveItem("projects", idx, 1)}
                      className={MINI_BTN_CLASS}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem("projects", idx)}
                      className={DELETE_BTN_CLASS}
                    >
                      Hapus
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">
                      Nama Proyek &amp; Tech Stack
                    </label>
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => updateProject(idx, "title", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">Periode</label>
                    <input
                      type="text"
                      value={proj.period}
                      onChange={(e) => updateProject(idx, "period", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Deskripsi / Fitur Utama (1 baris = 1 bullet)
                  </label>
                  <textarea
                    rows={3}
                    value={proj.bullets.join("\n")}
                    onChange={(e) => updateProjectBullets(idx, e.target.value)}
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            ))}
          </div>

          <button type="button" onClick={addProject} className={ADD_BTN_CLASS}>
            + Tambah Proyek
          </button>
        </>
      );
    }

    if (section.type === "education") {
      return (
        <>
          <div className="flex flex-col gap-2.5">
            {data.education.map((edu, idx) => (
              <div
                key={`edu-editor-${idx}`}
                id={`edu-card-${idx}`}
                className={ITEM_CARD_CLASS}
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                  <span className="text-xs font-semibold text-blue-600">
                    Pendidikan #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem("education", idx)}
                    className={DELETE_BTN_CLASS}
                  >
                    Hapus
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">Institusi</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => updateEducation(idx, "institution", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">Periode</label>
                    <input
                      type="text"
                      value={edu.period}
                      onChange={(e) => updateEducation(idx, "period", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">
                      Gelar / Jurusan / IPK
                    </label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateEducation(idx, "degree", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">Lokasi</label>
                    <input
                      type="text"
                      value={edu.location}
                      onChange={(e) => updateEducation(idx, "location", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button id="addEduBtn" type="button" onClick={addEducation} className={ADD_BTN_CLASS}>
            + Tambah Pendidikan
          </button>
        </>
      );
    }

    if (section.type === "skills") {
      return (
        <>
          <div className="flex flex-col gap-2.5">
            {data.skills.map((sk, idx) => (
              <div
                key={`skill-editor-${idx}`}
                id={`skill-card-${idx}`}
                className={ITEM_CARD_CLASS}
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                  <span className="text-xs font-semibold text-blue-600">
                    Kategori #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem("skills", idx)}
                    className={DELETE_BTN_CLASS}
                  >
                    Hapus
                  </button>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">Nama Kategori</label>
                  <input
                    type="text"
                    value={sk.category}
                    onChange={(e) => updateSkill(idx, "category", e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Daftar Keahlian (pisahkan dengan koma)
                  </label>
                  <input
                    type="text"
                    value={sk.items}
                    onChange={(e) => updateSkill(idx, "items", e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            ))}
          </div>

          <button type="button" onClick={addSkill} className={ADD_BTN_CLASS}>
            + Tambah Kategori Keahlian
          </button>
        </>
      );
    }

    // Custom section
    const entries = getCustomEntries(section.id);
    return (
      <>
        <div className="flex flex-col gap-2.5">
          {entries.map((entry, idx) => (
            <div
              key={`${section.id}-entry-${idx}`}
              id={`${section.id}-card-${idx}`}
              className={ITEM_CARD_CLASS}
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                <span className="text-xs font-semibold text-blue-600">Item #{idx + 1}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveCustomEntry(section.id, idx, -1)}
                    className={MINI_BTN_CLASS}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={idx === entries.length - 1}
                    onClick={() => moveCustomEntry(section.id, idx, 1)}
                    className={MINI_BTN_CLASS}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => removeCustomEntry(section.id, idx)}
                    className={DELETE_BTN_CLASS}
                  >
                    Hapus
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">Judul / Nama</label>
                  <input
                    type="text"
                    value={entry.title}
                    onChange={(e) =>
                      updateCustomEntry(section.id, idx, "title", e.target.value)
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">Periode</label>
                  <input
                    type="text"
                    value={entry.period}
                    onChange={(e) =>
                      updateCustomEntry(section.id, idx, "period", e.target.value)
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 max-[960px]:grid-cols-1">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Subjudul / Penerbit / Peran
                  </label>
                  <input
                    type="text"
                    value={entry.subtitle}
                    onChange={(e) =>
                      updateCustomEntry(section.id, idx, "subtitle", e.target.value)
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-600">
                    Lokasi / Keterangan
                  </label>
                  <input
                    type="text"
                    value={entry.location}
                    onChange={(e) =>
                      updateCustomEntry(section.id, idx, "location", e.target.value)
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-600">
                  Deskripsi / Poin (opsional, 1 baris = 1 bullet)
                </label>
                <textarea
                  rows={2}
                  value={entry.bullets.join("\n")}
                  onChange={(e) =>
                    updateCustomEntryBullets(section.id, idx, e.target.value)
                  }
                  className={TEXTAREA_CLASS}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => addCustomEntry(section.id)}
          className={ADD_BTN_CLASS}
        >
          + Tambah Item
        </button>
      </>
    );
  };

  return (
    <aside
      id="editorPanel"
      style={{ width: `${widthPx}px` }}
      className={`no-print min-w-[280px] max-w-[70vw] h-full max-h-full min-h-0 shrink-0 bg-white border-r border-slate-200/80 p-4 overflow-y-auto overflow-x-hidden max-[960px]:w-full max-[960px]:max-w-full max-[960px]:h-auto max-[960px]:max-h-none max-[960px]:overflow-visible max-[960px]:border-r-0 ${
        isMobileHidden ? "max-[960px]:hidden" : ""
      }`}
    >
      <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-100/90 border border-slate-200/70 px-3 py-2 rounded-lg mb-3.5">
        <span id="saveStatus" className="font-medium text-slate-700">
          {saveStatus}
        </span>
        <span id="wordCount" className="tabular-nums text-slate-500">
          {wordCount} kata
        </span>
      </div>

      {data.sections.map((section, idx) => {
        const open = isSectionOpen(section.id);
        return (
          <div
            key={section.id}
            className="border border-slate-200 rounded-xl mb-3 bg-white overflow-hidden shadow-2xs transition-colors"
          >
            <div className="w-full bg-slate-50/90 hover:bg-slate-100/80 px-3 py-2 flex items-center justify-between gap-2 transition-colors">
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                className="flex-1 flex items-center gap-2 font-semibold text-[13px] text-slate-900 cursor-pointer text-left min-w-0 py-0.5"
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white border border-slate-200 text-[11px] font-bold text-slate-600 tabular-nums">
                  {idx + 1}
                </span>
                <span className="truncate">{section.title || "Section Tanpa Nama"}</span>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  title="Pindah section ke atas"
                  disabled={idx === 0}
                  onClick={() => moveSection(idx, -1)}
                  className={MINI_BTN_CLASS}
                >
                  ↑
                </button>
                <button
                  type="button"
                  title="Pindah section ke bawah"
                  disabled={idx === data.sections.length - 1}
                  onClick={() => moveSection(idx, 1)}
                  className={MINI_BTN_CLASS}
                >
                  ↓
                </button>
                {section.type === "custom" && (
                  <button
                    type="button"
                    title="Hapus section kustom ini"
                    onClick={() => removeCustomSection(section.id)}
                    className={DELETE_BTN_CLASS}
                  >
                    ✕
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Toggle section"
                  onClick={() => toggleSection(section.id)}
                  className={`px-1.5 py-1 text-xs text-slate-600 hover:text-slate-900 transition-transform duration-200 cursor-pointer ${
                    open ? "rotate-180" : ""
                  }`}
                >
                  ▾
                </button>
              </div>
            </div>

            {open && (
              <div id={section.id} className="p-3.5 flex flex-col gap-2.5 border-t border-slate-100">
                <div className="flex flex-col gap-1 pb-2.5 border-b border-slate-100">
                  <label
                    htmlFor={`inp-title-${section.id}`}
                    className="text-xs font-medium text-slate-600"
                  >
                    Nama Section
                  </label>
                  <input
                    id={`inp-title-${section.id}`}
                    type="text"
                    value={section.title}
                    onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                    placeholder="Contoh: Sertifikasi, Organisasi, Publikasi"
                    className={`${INPUT_CLASS} bg-slate-50/70 focus:bg-white`}
                  />
                </div>

                {renderSectionBody(section)}
              </div>
            )}
          </div>
        );
      })}

      <button
        type="button"
        onClick={addCustomSection}
        className="w-full py-2.5 text-xs font-semibold rounded-xl border border-dashed border-blue-500/70 bg-blue-50/40 text-blue-700 hover:bg-blue-50 hover:border-blue-600 active:scale-[0.99] cursor-pointer transition-all"
      >
        + Tambah Section Baru
      </button>
    </aside>
  );
}