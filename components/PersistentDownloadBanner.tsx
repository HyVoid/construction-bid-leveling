'use client';

import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';

const EXCEL_TEMPLATE_URL =
  'https://theseusworkshop.com/l/ticni?utm_source=github&utm_medium=GitHub%20README';

export function PersistentDownloadBanner() {
  return (
    <aside
      aria-label="Offline Excel Bid Leveling Template Download"
      className="tw-bottom-banner fixed bottom-0 inset-x-0 z-40"
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-center px-4 py-2.5 sm:px-6 lg:px-10">
        <a
          href={EXCEL_TEMPLATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="tw-bottom-banner-link inline-flex items-center justify-center gap-2 rounded-md px-3 py-1.5 text-center text-[12px] sm:text-[13px] font-medium leading-snug"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Download the Free Offline Excel Bid Leveling Template (.xlsx — Pay What You Want, $0+)
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
