import { buildPdfFilenameBase } from "./filename";

function sanitizeLabColors(doc: Document): void {
  const allElements = [doc.documentElement, doc.body, ...Array.from(doc.querySelectorAll("*"))];

  for (const el of allElements) {
    const htmlEl = el as HTMLElement;
    if (!htmlEl.style) continue;

    const computed = doc.defaultView?.getComputedStyle(htmlEl);
    if (!computed) continue;

    const colorProps: Array<"color" | "backgroundColor" | "borderColor" | "outlineColor"> = [
      "color",
      "backgroundColor",
      "borderColor",
      "outlineColor",
    ];

    for (const prop of colorProps) {
      const val = computed[prop];
      if (val && (val.includes("lab(") || val.includes("oklab("))) {
        if (prop === "backgroundColor") {
          htmlEl.style.backgroundColor = "transparent";
        } else if (prop === "color") {
          htmlEl.style.color = "#000000";
        } else if (prop === "borderColor") {
          htmlEl.style.borderColor = "#000000";
        } else if (prop === "outlineColor") {
          htmlEl.style.outlineColor = "transparent";
        }
      }
    }
  }
}

export async function exportCvToPdf(
  sheetElement: HTMLElement | null,
  fullName: string
): Promise<void> {
  if (!sheetElement || typeof window === "undefined") {
    throw new Error("Elemen pratinjau CV tidak ditemukan.");
  }

  const html2pdfModule = await import("html2pdf.js");
  const html2pdf = html2pdfModule.default;

  const filename = `${buildPdfFilenameBase(fullName)}.pdf`;
  const A4_WIDTH_PX = 794;

  const rootStyle = getComputedStyle(document.documentElement);
  const marginVRaw = rootStyle.getPropertyValue("--cv-margin-v").trim() || "14mm";
  const marginHRaw = rootStyle.getPropertyValue("--cv-margin-h").trim() || "16mm";
  const marginVMm = Number.parseFloat(marginVRaw) || 14;
  const marginHMm = Number.parseFloat(marginHRaw) || 16;

  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.top = "0";
  wrapper.style.left = "-10000px";
  wrapper.style.width = `${A4_WIDTH_PX}px`;
  wrapper.style.backgroundColor = "#ffffff";
  wrapper.style.color = "#000000";
  wrapper.style.margin = "0";
  wrapper.style.padding = "0";
  wrapper.style.boxSizing = "border-box";
  wrapper.style.pointerEvents = "none";

  const clone = sheetElement.cloneNode(true) as HTMLElement;
  clone.style.width = `${A4_WIDTH_PX}px`;
  clone.style.minHeight = "auto";
  clone.style.margin = "0";
  clone.style.paddingTop = "0";
  clone.style.paddingBottom = "0";
  clone.style.paddingLeft = `${marginHMm}mm`;
  clone.style.paddingRight = `${marginHMm}mm`;
  clone.style.backgroundColor = "#ffffff";
  clone.style.color = "#000000";
  clone.style.boxSizing = "border-box";
  clone.style.boxShadow = "none";
  clone.style.border = "none";
  clone.style.borderRadius = "0";
  clone.style.transform = "none";

  clone
    .querySelectorAll(".print-layout-table > thead, .print-layout-table > tfoot")
    .forEach((el) => {
      (el as HTMLElement).style.display = "none";
    });

  clone.querySelectorAll(".cv-section-title").forEach((el) => {
    const titleEl = el as HTMLElement;
    titleEl.style.paddingBottom = "5px";
    titleEl.style.marginBottom = "6px";
    titleEl.style.lineHeight = "1.25";
    titleEl.style.color = "#000000";
    titleEl.style.borderBottomColor = "#000000";
  });

  clone.querySelectorAll("[data-jump]").forEach((el) => {
    const htmlEl = el as HTMLElement;
    htmlEl.style.outline = "none";
    htmlEl.style.backgroundColor = "transparent";
  });

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  await new Promise((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(resolve))
  );

  const opt = {
    margin: [marginVMm, 0, marginVMm, 0] as [number, number, number, number],
    filename,
    image: { type: "jpeg" as const, quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      width: A4_WIDTH_PX,
      windowWidth: A4_WIDTH_PX,
      scrollX: 0,
      scrollY: 0,
      x: 0,
      y: 0,
      onclone: (clonedDoc: Document) => {
        sanitizeLabColors(clonedDoc);
      },
    },
    jsPDF: {
      unit: "mm" as const,
      format: "a4" as const,
      orientation: "portrait" as const,
    },
    pagebreak: {
      mode: ["css", "legacy"],
      avoid: [".cv-entry", ".cv-skill-row"],
    },
  };

  try {
    await html2pdf().set(opt).from(clone).save();
  } finally {
    wrapper.remove();
  }
}