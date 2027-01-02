"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { CV_PRESETS, cloneCvData, normalizeCvData } from "@/data/cvPresets";
import { CvAppearance, CvData, PresetKey } from "@/types/cv";
import { buildPdfFilenameBase } from "@/utils/filename";
import { exportCvToPdf } from "@/utils/pdfExport";
import CvToolbar from "@/components/CvToolbar";
import CvEditorPanel from "@/components/CvEditorPanel";
import CvPreviewPanel from "@/components/CvPreviewPanel";
import { JumpTarget } from "@/components/A4Sheet";

const STORAGE_KEY = "ats_cv_maker_nextjs_v2";

const DEFAULT_APPEARANCE: CvAppearance = {
  fontFamily: "Arial, Helvetica, sans-serif",
  fontSize: "10pt",
  marginV: "14mm",
  marginH: "16mm",
};

function countWordsInCv(data: CvData): number {
  const sectionTitles = data.sections
    .filter((s) => s.type !== "profile")
    .map((s) => s.title);

  const customWords = Object.values(data.customEntries).flatMap((entries) =>
    entries.flatMap((e) => [e.title, e.subtitle, e.location, e.period, ...e.bullets])
  );

  const parts: string[] = [
    data.name,
    data.phone,
    data.email,
    data.location,
    data.linkedin,
    data.github,
    data.summary,
    ...sectionTitles,
    ...data.experiences.flatMap((e) => [
      e.company,
      e.role,
      e.location,
      e.period,
      ...e.bullets,
    ]),
    ...data.projects.flatMap((p) => [p.title, p.period, ...p.bullets]),
    ...data.education.flatMap((ed) => [
      ed.institution,
      ed.degree,
      ed.location,
      ed.period,
    ]),
    ...data.skills.flatMap((s) => [s.category, s.items]),
    ...customWords,
  ];

  const joined = parts.join(" ").trim();
  return joined ? joined.split(/\s+/).length : 0;
}

export default function HomePage() {
  const [preset, setPreset] = useState<PresetKey>("webdev");
  const [cvData, setCvData] = useState<CvData>(() => cloneCvData(CV_PRESETS.webdev));
  const [appearance, setAppearance] = useState<CvAppearance>(DEFAULT_APPEARANCE);
  const [saveStatus, setSaveStatus] = useState<string>("Tersimpan otomatis");
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [editorWidth, setEditorWidth] = useState<number>(440);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [resizeTrigger, setResizeTrigger] = useState<number>(0);
  const [mobileTab, setMobileTab] = useState<"editor" | "preview">("editor");

  const workspaceRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasHydratedRef = useRef<boolean>(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  // Load saved state from localStorage once after initial hydration
  useEffect(() => {
    if (hasHydratedRef.current) return;
    hasHydratedRef.current = true;

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          preset?: PresetKey;
          cvData?: Record<string, unknown>;
          appearance?: CvAppearance;
        };
        const activePreset =
          parsed.preset && CV_PRESETS[parsed.preset] ? parsed.preset : "webdev";
        setPreset(activePreset);
        if (parsed.cvData) {
          setCvData(normalizeCvData(parsed.cvData, CV_PRESETS[activePreset]));
        }
        if (parsed.appearance) {
          setAppearance({ ...DEFAULT_APPEARANCE, ...parsed.appearance });
        }
      }
    } catch {
      setCvData(cloneCvData(CV_PRESETS.webdev));
    }
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ preset, cvData, appearance })
      );
      setSaveStatus("Tersimpan otomatis");
    } catch {
      setSaveStatus("Penyimpanan lokal terbatas");
    }
  }, [preset, cvData, appearance]);

  // Sync CSS custom properties for A4 & print
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--cv-font", appearance.fontFamily);
    root.style.setProperty("--cv-size", appearance.fontSize);
    root.style.setProperty("--cv-margin-v", appearance.marginV);
    root.style.setProperty("--cv-margin-h", appearance.marginH);
    root.style.setProperty("--cv-margin", `${appearance.marginV} ${appearance.marginH}`);
    setResizeTrigger((n) => n + 1);
  }, [appearance]);

  // Resizable split-pane pointer handlers
  const handleResizerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleResizerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !workspaceRef.current) return;
    const rect = workspaceRef.current.getBoundingClientRect();
    const nextWidth = e.clientX - rect.left;
    const minW = 280;
    const maxW = rect.width - 320;
    if (nextWidth >= minW && nextWidth <= maxW) {
      setEditorWidth(nextWidth);
      setResizeTrigger((n) => n + 1);
    }
  };

  const handleResizerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Click-to-jump from A4 preview to editor field
  const handleJumpToEditor = useCallback(({ focusSelector }: JumpTarget) => {
    if (window.innerWidth <= 960) {
      setMobileTab("editor");
    }

    if (focusSelector) {
      setTimeout(() => {
        const targetEl = document.querySelector(focusSelector) as HTMLElement | null;
        if (!targetEl) return;

        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        targetEl.classList.remove("jump-highlight");
        void targetEl.offsetWidth;
        targetEl.classList.add("jump-highlight");

        if (targetEl.matches("input, textarea")) {
          targetEl.focus({ preventScroll: true });
        } else {
          const firstInput = targetEl.querySelector(
            "input, textarea"
          ) as HTMLElement | null;
          if (firstInput) firstInput.focus({ preventScroll: true });
        }
      }, window.innerWidth <= 960 ? 60 : 120);
    }
  }, []);

  const handleSelectPreset = (nextPreset: PresetKey) => {
    setPreset(nextPreset);
    setCvData(cloneCvData(CV_PRESETS[nextPreset]));
    showToast(
      nextPreset === "webdev"
        ? 'Template "Software Developer" dimuat'
        : 'Template "Data Analyst" dimuat'
    );
  };

  const handleReset = () => {
    setCvData(cloneCvData(CV_PRESETS[preset]));
    showToast("CV dikembalikan ke template bawaan");
  };

  const handleExportJson = () => {
    const filenameBase = buildPdfFilenameBase(cvData.name);
    const blob = new Blob([JSON.stringify(cvData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${filenameBase}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    showToast("Mengunduh backup JSON");
  };

  const handleImportJsonFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Record<string, unknown>;
        setCvData(normalizeCvData(parsed, CV_PRESETS[preset]));
        showToast("Data JSON berhasil dimuat");
      } catch {
        alert("File JSON tidak valid.");
      }
    };
    reader.readAsText(file);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    const sheetEl = document.getElementById("cvPreview");
    const filename = `${buildPdfFilenameBase(cvData.name)}.pdf`;
    setIsExporting(true);
    showToast(`Menyiapkan ${filename}...`);
    try {
      await exportCvToPdf(sheetEl, cvData.name);
      showToast(`Mengunduh ${filename}`);
    } catch (err) {
      console.error("Download PDF error:", err);
      showToast("Gagal membuat PDF. Cek console browser.");
    } finally {
      setIsExporting(false);
    }
  };

  const wordCount = countWordsInCv(cvData);

  return (
    <div className="print-reset min-h-dvh min-[961px]:h-dvh min-[961px]:overflow-hidden flex flex-col bg-slate-50 text-slate-900">
      <CvToolbar
        preset={preset}
        appearance={appearance}
        isExporting={isExporting}
        onSelectPreset={handleSelectPreset}
        onChangeAppearance={setAppearance}
        onExportJson={handleExportJson}
        onImportJsonFile={handleImportJsonFile}
        onReset={handleReset}
        onPrintPdf={handlePrintPdf}
        onDownloadPdf={handleDownloadPdf}
      />

      {/* Mobile Tab Switcher */}
      <div className="no-print hidden max-[960px]:flex bg-white border-b border-slate-200 px-3 py-2 gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setMobileTab("editor")}
          className={`flex-1 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
            mobileTab === "editor"
              ? "bg-blue-600 border-blue-600 text-white shadow-2xs"
              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
          }`}
        >
          Editor CV
        </button>
        <button
          type="button"
          onClick={() => {
            setMobileTab("preview");
            setResizeTrigger((n) => n + 1);
          }}
          className={`flex-1 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
            mobileTab === "preview"
              ? "bg-blue-600 border-blue-600 text-white shadow-2xs"
              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
          }`}
        >
          Pratinjau A4
        </button>
      </div>

      {/* Main Split Workspace */}
      <main
        ref={workspaceRef}
        id="workspace"
        className="print-reset flex items-stretch flex-1 min-h-0 min-[961px]:overflow-hidden max-[960px]:block max-[960px]:overflow-visible"
      >
        <CvEditorPanel
          data={cvData}
          widthPx={editorWidth}
          isMobileHidden={mobileTab !== "editor"}
          saveStatus={saveStatus}
          wordCount={wordCount}
          onChangeData={setCvData}
        />

        {/* Draggable Divider */}
        <div
          id="panelResizer"
          title="Geser untuk mengatur lebar panel"
          onPointerDown={handleResizerPointerDown}
          onPointerMove={handleResizerPointerMove}
          onPointerUp={handleResizerPointerUp}
          className={`no-print w-1.5 h-full shrink-0 cursor-col-resize relative select-none touch-none transition-colors max-[960px]:hidden ${
            isDragging ? "bg-blue-600" : "bg-slate-200/80 hover:bg-blue-600/80"
          }`}
        />

        <CvPreviewPanel
          data={cvData}
          isMobileHidden={mobileTab !== "preview"}
          resizeTrigger={resizeTrigger}
          onJumpToEditor={handleJumpToEditor}
        />
      </main>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="no-print fixed bottom-5 right-5 bg-slate-900 text-white border border-slate-800 px-4 py-2.5 rounded-xl text-xs font-medium shadow-lg z-50 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-blue-400" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}