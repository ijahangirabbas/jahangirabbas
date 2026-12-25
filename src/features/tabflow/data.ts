export const TABFLOW = {
  name: "TabFlow",
  path: "/tabflow",
  url: "https://www.jahangirabbas.com/tabflow",
  chromeWebStoreUrl:
    "https://chromewebstore.google.com/detail/tabflow/mhibinnmahppiepmfobjjieomigpoobm",
  githubUrl: "https://github.com/ijahangirabbas/tabflow",
  privacyUrl: "https://ijahangirabbas.github.io/tabflow/privacy.html",
  publisher: "Jahangir Abbas (Jeem Labs)",
  category: "Chrome Extension (Workflow & Planning)",
  price: "Free",
  title:
    "TabFlow — Keyboard-First Previous Tab Switcher & Workspaces for Chrome | Jahangir Abbas",
  description:
    "TabFlow is a free Chrome extension by Jahangir Abbas that adds Alt+S to jump back to your previous tab across windows, plus saved workspaces, recovery snapshots, and duplicate tab review. 100% local-only, no account required.",
  heroStatement:
    "Chrome has no built-in shortcut to jump back to your previous tab across windows. TabFlow adds Alt+S plus workspaces, recovery snapshots, and duplicate review—100% local.",
} as const;

export const TABFLOW_SHORTCUTS = [
  {
    keys: "Alt+S",
    title: "Previous tab",
    description:
      "Jump back to the tab you were just using. Press again to toggle back.",
  },
  {
    keys: "Alt+Shift+2",
    title: "2nd most recent tab",
    description:
      "Jump to your second most recently used tab across Chrome windows.",
  },
  {
    keys: "Alt+Shift+3",
    title: "3rd most recent tab",
    description:
      "Jump to your third most recently used tab across Chrome windows.",
  },
] as const;

export const TABFLOW_FEATURES = [
  {
    title: "Keyboard-first MRU switching",
    description:
      "A most-recently-used tab switcher that works across Chrome windows, so you can return to the last tab you used without hunting through the tab strip.",
  },
  {
    title: "Saved workspaces",
    description:
      "Save groups of tabs as named workspaces and restore them later when you need that set of pages again.",
  },
  {
    title: "Recovery snapshots",
    description:
      "Keep recovery snapshots of open tabs so you can restore a previous working set after a close, crash, or restart.",
  },
  {
    title: "Duplicate tab review",
    description:
      "Review duplicate tabs before closing extras, so the same page is not left open in several places.",
  },
  {
    title: "Local-only privacy",
    description:
      "TabFlow is 100% local. No account is required, and there is no cloud sync or tracking.",
  },
  {
    title: "Free Chrome extension",
    description:
      "Published by Jahangir Abbas (Jeem Labs) as a free Workflow & Planning extension on the Chrome Web Store.",
  },
] as const;

export const TABFLOW_COMPARISON = {
  columns: ["TabFlow", "QuicKey", "CLUT", "OneTab"] as const,
  rows: [
    {
      capability: "MRU previous-tab switching across windows",
      values: [
        "Yes. Alt+S, Alt+Shift+2, and Alt+Shift+3 jump across windows.",
        "Yes. MRU list and shortcuts; can optionally limit switching to the current window.",
        "Yes. Cycles last-used tabs across Chrome windows.",
        "No. Collapses open tabs into a list instead of switching by recency.",
      ],
    },
    {
      capability: "Saved workspaces",
      values: [
        "Yes. Named saved workspaces.",
        "No.",
        "No.",
        "Yes. Saved tab lists and folders.",
      ],
    },
    {
      capability: "Recovery snapshots",
      values: [
        "Yes. Recovery snapshots of open tabs.",
        "No.",
        "No.",
        "Saved lists persist after a crash or restart. No scheduled snapshots of currently open tabs.",
      ],
    },
    {
      capability: "Duplicate tab review",
      values: [
        "Yes. Review duplicates before closing extras.",
        "No.",
        "No.",
        "Can filter duplicate tabs when collapsing a window.",
      ],
    },
    {
      capability: "Local-only privacy without accounts",
      values: [
        "Yes. No account, no cloud sync, no tracking.",
        "No account. Tab data stays local; anonymized performance metrics are sent.",
        "Yes. No account; the developer states it does not collect or use data.",
        "No account for core use. Optional encrypted Backup & Sync and share-as-web-page.",
      ],
    },
  ],
} as const;

export const TABFLOW_FAQS = [
  {
    question: "How do I jump to the previous tab in Chrome?",
    answer:
      "Chrome has no built-in shortcut to jump back to the previously used tab across windows. Ctrl+Tab and Ctrl+Shift+Tab move through tabs in the current window. After installing TabFlow, press Alt+S to jump back to your previous tab. Press Alt+S again to toggle back.",
  },
  {
    question: "Does TabFlow work across Chrome windows?",
    answer:
      "Yes. TabFlow is a keyboard-first most-recently-used tab switcher across Chrome windows. Alt+S returns to the previous tab, and Alt+Shift+2 and Alt+Shift+3 jump to your 2nd and 3rd most recent tabs even when those tabs are in another window.",
  },
  {
    question: "Does TabFlow collect browsing data or require an account?",
    answer:
      "No account is required. TabFlow is 100% local-only: there is no cloud sync and no tracking. Tab switching, workspaces, recovery snapshots, and duplicate review stay on your device. The privacy policy is published at https://ijahangirabbas.github.io/tabflow/privacy.html.",
  },
  {
    question: "How is TabFlow different from QuicKey, CLUT, and OneTab?",
    answer:
      "QuicKey and CLUT also help you switch among recently used tabs. OneTab collapses open tabs into a saved list. TabFlow combines cross-window previous-tab shortcuts with saved workspaces, recovery snapshots, duplicate tab review, and local-only privacy without an account.",
  },
  {
    question: "How do I customize TabFlow keyboard shortcuts?",
    answer:
      "Open chrome://extensions/shortcuts in Chrome, find TabFlow, and assign the commands you want. Chrome may leave a suggested shortcut unassigned if it conflicts with another extension or a browser shortcut. After changing keys, confirm the assignment on that same page.",
  },
] as const;

export const tabflowSoftwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TabFlow",
  applicationCategory: "BrowserApplication",
  operatingSystem: "Chrome",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  url: TABFLOW.url,
  downloadUrl: TABFLOW.chromeWebStoreUrl,
  author: {
    "@type": "Person",
    name: "Jahangir Abbas",
    url: "https://www.jahangirabbas.com",
  },
  description: TABFLOW.description,
  isAccessibleForFree: true,
  publisher: {
    "@type": "Organization",
    name: "Jeem Labs",
  },
};

export const tabflowFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: TABFLOW_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};
