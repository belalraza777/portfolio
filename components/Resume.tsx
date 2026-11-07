"use client";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { FaDownload } from "react-icons/fa6";
import { profile } from "@/data/profile";

type Props = { className?: string; children: ReactNode };

export default function Resume({ className = "", children }: Props) {
  const [open, setOpen] = useState(false);

  // Close the popup with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button onClick={() => setOpen(true)} className={`cursor-pointer ${className}`}>
        {children}
      </button>

      {open &&
        createPortal(
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-sm rounded-2xl border border-white/25 bg-[#341b88] p-6 text-center shadow-2xl"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-r from-orange to-pink text-xl">
                <FaDownload />
              </span>
              <h3 className="mt-4 text-xl font-bold">Download Resume?</h3>
              <p className="mt-2 font-medium text-white/80">
                Are you sure you want to download my resume (PDF)?
              </p>

              <div className="mt-6 flex justify-center gap-3">
                <button onClick={() => setOpen(false)} className="btn-glass cursor-pointer">
                  Cancel
                </button>
                <a
                  href={profile.resume}
                  download="Belal_Raza_Resume.pdf"
                  onClick={() => setOpen(false)}
                  className="btn-main"
                >
                  Yes, Download
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}