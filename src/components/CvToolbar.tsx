"use client";

import React, { useRef } from "react";
import { CvAppearance, PresetKey } from "@/types/cv";

interface CvToolbarProps {
  preset: PresetKey;
  appearance: CvAppearance;
  isExporting: boolean;
  onSelectPreset: (preset: PresetKey) => void;
  onChangeAppearance: (next: CvAppearance) => void;
  onExportJson: () => void;
  onImportJsonFile: (file: File) => void;
  onReset: () => void;
  onPrintPdf: () => void;
  onDownloadPdf: () => void;
}

const CONTROL_SELECT_CLASS =
  "px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-lg bg-slate-50/70 hover:bg-white text-slate-800 cursor-pointer transition-colors focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15";

const ACTION_BTN_CLASS =
  "px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:scale-[0.98] cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-blue-600/15";

export default function CvToolbar({
  preset,
  appearance,
  isExporting,
  onSelectPreset,
  onChangeAppearance,
  onExportJson,
  onImportJsonFile,
  onReset,
  onPrintPdf,
  onDownloadPdf,
}: CvToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const marginValue = `${appearance.marginV}|${appearance.marginH}`;

  const handleMarginChange = (val: string) => {
    const [marginV, marginH] = val.split("|");
    onChangeAppearance({
      ...appearance,
      marginV: marginV || "14mm",
      marginH: marginH || "16mm",
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJsonFile(file);
    }
    e.target.value = "";
  };

  return (
    <header className="no-print bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2 flex flex-wrap items-center justify-between gap-2.5 sticky top-0 z-30">
      <div className="flex items-center gap-2.5">
        {/* <span className="inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" /> */}
        <div className="font-bold text-sm tracking-tight text-slate-900">
          ATS CV Maker
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <select
          aria-label="Pilih Template CV"
          value={preset}
          onChange={(e) => onSelectPreset(e.target.value as PresetKey)}
          className={CONTROL_SELECT_CLASS}
        >
          <option value="webdev">Template: Software Developer</option>
          <option value="data">Template: Data Analyst</option>
        </select>

        <select
          aria-label="Jenis Font ATS"
          value={appearance.fontFamily}
          onChange={(e) =>
            onChangeAppearance({ ...appearance, fontFamily: e.target.value })
          }
          className={CONTROL_SELECT_CLASS}
        >
          <option value="Arial, Helvetica, sans-serif">Font: Arial (ATS)</option>
          <option value="Georgia, 'Times New Roman', serif">Font: Georgia</option>
          <option value="'Times New Roman', Times, serif">Font: Times New Roman</option>
          <option value="'Segoe UI', Roboto, sans-serif">Font: Sans Modern</option>
        </select>

        <select
          aria-label="Ukuran Font"
          value={appearance.fontSize}
          onChange={(e) =>
            onChangeAppearance({ ...appearance, fontSize: e.target.value })
          }
          className={CONTROL_SELECT_CLASS}
        >
          <option value="9.5pt">9.5pt</option>
          <option value="10pt">10pt</option>
          <option value="10.5pt">10.5pt</option>
        </select>

        <select
          aria-label="Margin Halaman"
          value={marginValue}
          onChange={(e) => handleMarginChange(e.target.value)}
          className={CONTROL_SELECT_CLASS}
        >
          <option value="11mm|14mm">Margin: Narrow</option>
          <option value="14mm|16mm">Margin: Normal</option>
          <option value="18mm|20mm">Margin: Wide</option>
        </select>

        <span className="hidden md:inline-block h-4 w-px bg-slate-200 mx-0.5" aria-hidden="true" />

        <button type="button" onClick={onExportJson} className={ACTION_BTN_CLASS}>
          Export JSON
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={ACTION_BTN_CLASS}
        >
          Import JSON
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleFileChange}
          className="hidden"
        />

        <button type="button" onClick={onReset} className={ACTION_BTN_CLASS}>
          Reset
        </button>

        <button
          type="button"
          onClick={onPrintPdf}
          title="Cetak atau simpan sebagai PDF lewat browser"
          className={ACTION_BTN_CLASS}
        >
          Cetak PDF
        </button>

        <button
          type="button"
          disabled={isExporting}
          onClick={onDownloadPdf}
          title="Unduh langsung file PDF"
          className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-blue-600 bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 active:scale-[0.98] cursor-pointer transition-all shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-600/30"
        >
          {isExporting ? "Menyiapkan PDF..." : "Download PDF"}
        </button>
      </div>
    </header>
  );
}