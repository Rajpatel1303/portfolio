"use client";

import { useEffect } from "react";
import { Download, Printer } from "lucide-react";

export function ResumePrintButton() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("print") === "1") {
      let cancelled = false;
      const runPrint = async () => {
        await document.fonts?.ready;
        if (!cancelled) {
          setTimeout(() => {
            if (!cancelled) window.print();
          }, 200);
        }
      };
      runPrint();
      return () => {
        cancelled = true;
      };
    }
  }, []);

  return (
    <div className="flex items-center gap-2.5 print:hidden">
      <button
        type="button"
        onClick={() => window.print()}
        className="mono inline-flex items-center gap-2 rounded-full border border-black/25 px-4 py-2 transition-colors hover:border-black hover:bg-[#121210] hover:text-[#ece7db]"
      >
        <Printer className="h-[13px] w-[13px]" />
        Print
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="mono inline-flex items-center gap-2 rounded-full bg-[#121210] px-5 py-2 text-[#ece7db] transition-colors hover:bg-[#ff4a1c]"
      >
        <Download className="h-[13px] w-[13px]" />
        Download PDF
      </button>
    </div>
  );
}
