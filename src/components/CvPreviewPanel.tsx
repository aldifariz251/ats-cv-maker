"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { CvData } from "@/types/cv";
import A4Sheet, { JumpTarget } from "./A4Sheet";

interface CvPreviewPanelProps {
  data: CvData;
  isMobileHidden: boolean;
  resizeTrigger: number;
  onJumpToEditor: (target: JumpTarget) => void;
}

const MIN_ZOOM = 0.4;
const MAX_ZOOM = 1.5;
const ZOOM_STEP = 0.1;

export default function CvPreviewPanel({
  data,
  isMobileHidden,
  resizeTrigger,
  onJumpToEditor,
}: CvPreviewPanelProps) {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [viewportHeight, setViewportHeight] = useState<number | undefined>(undefined);

  const panelRef = useRef<HTMLElement | null>(null);
  const sheetRef = useRef<HTMLElement | null>(null);

  const updateViewportHeight = useCallback((currentZoom: number) => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    requestAnimationFrame(() => {
      const scaledHeight = sheet.offsetHeight * currentZoom;
      setViewportHeight(scaledHeight + 32);
    });
  }, []);

  const applyZoom = useCallback(
    (nextZoom: number) => {
      const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(nextZoom * 100) / 100));
      setZoomLevel(clamped);
      updateViewportHeight(clamped);
    },
    [updateViewportHeight]
  );

  const fitZoomToPanel = useCallback(() => {
    const panel = panelRef.current;
    const sheet = sheetRef.current;
    if (!panel || !sheet) return;

    const availableWidth = panel.clientWidth - 48;
    if (sheet.offsetWidth > 0 && availableWidth > 0) {
      applyZoom(Math.min(1, availableWidth / sheet.offsetWidth));
    }
  }, [applyZoom]);

  useEffect(() => {
    updateViewportHeight(zoomLevel);
  }, [data, zoomLevel, updateViewportHeight]);

  useEffect(() => {
    fitZoomToPanel();
  }, [resizeTrigger, fitZoomToPanel]);

  useEffect(() => {
    const handleResize = () => fitZoomToPanel();
    window.addEventListener("resize", handleResize);
    const timer = setTimeout(() => fitZoomToPanel(), 60);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [fitZoomToPanel]);

  const handleWheel = (e: React.WheelEvent<HTMLElement>) => {
    if (e.ctrlKey) {
      e.preventDefault();
      applyZoom(zoomLevel + (e.deltaY < 0 ? 0.08 : -0.08));
    }
  };

  return (
    <section
      ref={panelRef}
      id="previewPanel"
      onWheel={handleWheel}
      className={`print-reset flex-1 min-w-[280px] min-h-0 h-full max-h-full bg-slate-100/90 px-6 py-4 pb-8 overflow-auto flex flex-col items-center max-[960px]:w-full max-[960px]:max-w-full max-[960px]:h-auto max-[960px]:max-h-none max-[960px]:overflow-visible max-[960px]:p-3 ${
        isMobileHidden ? "max-[960px]:hidden" : ""
      }`}
    >
      <div className="no-print sticky top-0 z-20 flex items-center justify-between gap-3 w-full max-w-[210mm] bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-xl px-3.5 py-2 mb-4 shadow-xs max-[960px]:flex-wrap max-[960px]:justify-center">
        <span className="text-xs text-slate-600">
          <strong className="text-slate-900 font-semibold">Pratinjau A4</strong> · Klik bagian untuk edit ·{" "}
          <span className="text-blue-600 font-medium">Ctrl + Scroll</span> zoom
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            id="zoomOutBtn"
            title="Zoom Out (−)"
            onClick={() => applyZoom(zoomLevel - ZOOM_STEP)}
            className="w-7 h-7 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-semibold cursor-pointer inline-flex items-center justify-center hover:bg-slate-100 active:scale-95 transition"
          >
            −
          </button>
          <span
            id="zoomLabel"
            className="text-xs font-semibold min-w-[44px] text-center text-slate-900 tabular-nums"
          >
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            type="button"
            id="zoomInBtn"
            title="Zoom In (+)"
            onClick={() => applyZoom(zoomLevel + ZOOM_STEP)}
            className="w-7 h-7 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-semibold cursor-pointer inline-flex items-center justify-center hover:bg-slate-100 active:scale-95 transition"
          >
            +
          </button>
          <button
            type="button"
            id="zoomFitBtn"
            onClick={fitZoomToPanel}
            className="ml-1 px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-800 cursor-pointer hover:bg-slate-100 active:scale-95 transition"
          >
            Fit
          </button>
        </div>
      </div>

      <div
        id="zoomViewport"
        className="print-reset w-full flex justify-center items-start pb-6"
        style={viewportHeight ? { height: `${viewportHeight}px` } : undefined}
      >
        <div
          id="zoomStage"
          className="print-reset origin-top transition-transform duration-150 ease-out will-change-transform"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <A4Sheet data={data} sheetRef={sheetRef} onJumpToEditor={onJumpToEditor} />
        </div>
      </div>
    </section>
  );
}