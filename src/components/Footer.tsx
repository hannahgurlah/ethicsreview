import React from "react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-slate-600 sm:flex-row sm:px-10">
        <p>
          &copy; {year} University of the Visayas Institutional Review Board (UV
          IRB). All rights reserved.
        </p>
        <p className="flex flex-wrap items-center gap-1.5 text-slate-600">
          <span>
            Designed by{" "}
            <a
              href="https://gurlah.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#15803d] hover:underline"
            >
              Gurlah
            </a>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            &middot;
          </span>
          <span>
            Powered by <strong className="font-semibold text-[#111827]">Basar</strong>
          </span>
        </p>
      </div>
    </footer>
  );
}
