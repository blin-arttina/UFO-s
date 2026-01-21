// assets/data.js
// Dark-site data library for declassified / official UFO, UAP, USO material.
// Date filter uses: dateRange = "pre1940" | "1940to1990" | "after1990" | "unknown"

window.UAP_DATA = {
  sources: [
    // ===== Core collections =====
    {
      id: "cia-ufo-collection",
      agency: "CIA",
      type: "Collection",
      title: "CIA Reading Room: UFOs — Fact or Fiction?",
      desc: "Official CIA collection. Documents mainly from the 1940s through early 1990s. Good for memos and internal notes.",
      tags: ["UFO", "UAP", "CIA", "Declassified", "Collection"],
      dateRange: "1940to1990",
      img: "https://www.cia.gov/readingroom/sites/default/files/styles/homepage_hero/public/readingroom/collections/UFOs_1.jpg",
      links: [
        { label: "Open collection", url: "https://www.cia.gov/readingroom/collection/ufos-fact-or-fiction" }
      ]
    },
    {
      id: "cia-memo-attached",
      agency: "CIA",
      type: "Document",
      title: "CIA: Recent sightings of unexplained objects (with memo attached)",
      desc: "Example CIA record explicitly noting a memo attached. Useful for correspondence hunting patterns.",
      tags: ["CIA", "Memo", "Correspondence", "Declassified", "UFO"],
      dateRange: "1940to1990",
      img: "https://www.cia.gov/readingroom/sites/default/files/styles/large/public/readingroom/documents/readingroom_document.jpg",
      links: [
        { label: "Open document", url: "https://www.cia.gov/readingroom/document/0000015340" }
      ]
    },

    // ===== NARA / Blue Book / UAP hub =====
    {
      id: "nara-bluebook",
      agency: "NARA",
      type: "Archive guide",
      title: "National Archives: Project BLUE BOOK (USAF UFO records)",
      desc: "Official NARA guide for Air Force Blue Book. Explains access and scope (Project closed 1969).",
      tags: ["NARA", "USAF", "Blue Book", "UFO", "Declassified"],
      dateRange: "1940to1990",
      img: "https://www.archives.gov/files/news/articles/project-blue-book-50th-anniversary-thumbnail.jpg",
      links: [
        { label: "Open Blue Book guide", url: "https://www.archives.gov/research/military/air-force/ufos" }
      ]
    },
    {
      id: "nara-uap-hub",
      agency: "NARA",
      type: "Hub",
      title: "National Archives: UFO and UAP-related Records (hub)",
      desc: "NARA hub for UFO/UAP records across collections. Includes catalog pointers and downloadable items.",
      tags: ["NARA", "UAP", "UFO", "Catalog", "Declassified"],
      dateRange: "unknown",
      img: "https://www.archives.gov/files/research/topics/uaps/uaps-banner.jpg",
      links: [
        { label: "Open UAP hub", url: "https://www.archives.gov/research/topics/uaps" },
        { label: "Search NARA Catalog", url: "https://catalog.archives.gov/" }
      ]
    },

    // ===== AARO =====
    {
      id: "aaro-uap-records",
      agency: "AARO",
      type: "Portal",
      title: "AARO: UAP Records / Information Papers",
      desc: "AARO’s official UAP records page that points into NARA access paths and ongoing digitization.",
      tags: ["AARO", "UAP", "NARA", "Records"],
      dateRange: "after1990",
      img: "https://www.aaro.mil/portals/136/Images/AARO_Logo.png",
      links: [
        { label: "Open AARO UAP Records", url: "https://www.aaro.mil/UAP-Records/" }
      ]
    },
    {
      id: "aaro-official-imagery",
      agency: "AARO",
      type: "Images",
      title: "AARO: Official UAP Imagery",
      desc: "AARO’s official imagery page for UAP cases and media items they publish.",
      tags: ["AARO", "UAP", "Images", "DoD"],
      dateRange: "after1990",
      img: "https://www.aaro.mil/portals/136/Images/AARO_Logo.png",
      links: [
        { label: "Open Official UAP Imagery", url: "https://www.aaro.mil/UAP-Cases/Official-UAP-Imagery/" }
      ]
    },

    // ===== DIA correspondence cluster =====
    {
      id: "dia-foia-reading-room",
      agency: "DIA",
      type: "FOIA Reading Room",
      title: "DIA FOIA Electronic Reading Room",
      desc: "Official DIA portal for previously released FOIA records. Use it to locate AATIP/UAP-related PDFs and letters.",
      tags: ["DIA", "FOIA", "UAP", "Correspondence", "PDF"],
      dateRange: "after1990",
      img: "https://www.dia.mil/portals/110/Images/DIA_Seal.png",
      links: [
        { label: "Open DIA Reading Room", url: "https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/" }
      ]
    },
    {
      id: "dia-170015",
      agency: "DIA",
      type: "Memo / Correspondence (PDF)",
      title: "DIA PDF: Senator Harry Reid request re: AAITP protections (FileId 170015)",
      desc: "DoD/DIA-hosted PDF referencing a letter request and special access protection. Good correspondence anchor.",
      tags: ["DIA", "PDF", "Letter", "Memo", "Correspondence", "AAITP", "AATIP", "UAP"],
      dateRange: "after1990",
      img: "https://www.dia.mil/portals/110/Images/FOIA/foia.jpg",
      links: [
        { label: "Open PDF 170015", url: "https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/170015/" }
      ]
    },
    {
      id: "dia-170016",
      agency: "DIA",
      type: "Related PDF",
      title: "DIA PDF: Related file (FileId 170016)",
      desc: "A related DIA PDF in the same release cluster as 170015. Useful for connected names and routing trails.",
      tags: ["DIA", "PDF", "Related", "Correspondence", "UAP"],
      dateRange: "after1990",
      img: "https://www.dia.mil/portals/110/Images/FOIA/foia.jpg",
      links: [
        { label: "Open PDF 170016", url: "https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/170016/" }
      ]
    },

    // ===== FBI Vault correspondence set =====
    {
      id: "fbi-vault-bluebook-correspondence",
      agency: "FBI",
      type: "Vault file set",
      title: "FBI Vault: Project Blue Book (UFO) — includes correspondence",
      desc: "FBI Vault file set that includes correspondence references related to Blue Book naming and contacts (late 1980s).",
      tags: ["FBI", "Vault", "Correspondence", "Blue Book", "UFO"],
      dateRange: "1940to1990",
      img: "https://vault.fbi.gov/static/images/fbi-seal.2e0f6b2a.png",
      links: [
        { label: "Open FBI Vault set", url: "https://vault.fbi.gov/Project%20Blue%20Book%20%28UFO%29%20" }
      ]
    },

    // ===== AFTER 1990s: ODNI / NASA / USAF / NARA bulk downloads =====
    {
      id: "odni-2021-prelim-uap",
      agency: "ODNI",
      type: "Report (PDF)",
      title: "ODNI: Preliminary Assessment — Unidentified Aerial Phenomena (June 25, 2021)",
      desc: "Unclassified ODNI report to Congress. Key modern baseline document.",
      tags: ["ODNI", "UAP", "Report", "PDF", "Unclassified", "After 1990"],
      dateRange: "after1990",
      img: "https://www.dni.gov/files/ODNI/images/odni-seal.png",
      links: [
        { label: "Open PDF", url: "https://www.dni.gov/files/ODNI/documents/assessments/Prelimary-Assessment-UAP-20210625.pdf" },
        { label: "ODNI page", url: "https://www.dni.gov/index.php/newsroom/reports-publications/reports-publications-2021/3550-preliminary-assessment-unidentified-aerial-phenomena" }
      ]
    },
    {
      id: "odni-2022-annual-uap",
      agency: "ODNI",
      type: "Annual Report (PDF)",
      title: "ODNI: 2022 Annual Report on Unidentified Aerial Phenomena",
      desc: "Unclassified annual report to Congress. Tracks cases, reporting periods, and categories.",
      tags: ["ODNI", "UAP", "Annual", "PDF", "Unclassified", "After 1990"],
      dateRange: "after1990",
      img: "https://www.dni.gov/files/ODNI/images/odni-seal.png",
      links: [
        { label: "Open PDF", url: "https://www.dni.gov/files/ODNI/documents/assessments/Unclassified-2022-Annual-Report-UAP.pdf" },
        { label: "ODNI page", url: "https://www.dni.gov/index.php/newsroom/reports-publications/reports-publications-2023/3667-2022-annual-report-on-unidentified-aerial-phenomena" }
      ]
    },
    {
      id: "odni-fy2023-consolidated-uap",
      agency: "ODNI / DoD",
      type: "Annual Report (PDF)",
      title: "FY2023 Consolidated Annual Report on UAP (published Oct 2023)",
      desc: "ODNI + DoD consolidated annual report. Covers defined reporting periods and attribution categories.",
      tags: ["ODNI", "DoD", "UAP", "Annual", "PDF", "Unclassified", "After 1990"],
      dateRange: "after1990",
      img: "https://www.dni.gov/files/ODNI/images/odni-seal.png",
      links: [
        { label: "Open PDF (ODNI)", url: "https://www.dni.gov/files/ODNI/documents/assessments/FY2023-Consolidated-Annual-Report-UAP-Oct2023.pdf" },
        { label: "ODNI page", url: "https://www.dni.gov/index.php/newsroom/reports-publications/reports-publications-2023/3733-2023-consolidated-annual-report-on-unidentified-anomalous-phenomena" }
      ]
    },
    {
      id: "odni-fy2024-consolidated-uap",
      agency: "ODNI / DoD",
      type: "Annual Report (page)",
      title: "FY2024 Consolidated Annual Report on UAP (published Nov 2024)",
      desc: "Publication page for the FY2024 consolidated report.",
      tags: ["ODNI", "DoD", "UAP", "Annual", "Unclassified", "After 1990"],
      dateRange: "after1990",
      img: "https://www.dni.gov/files/ODNI/images/odni-seal.png",
      links: [
        { label: "ODNI page", url: "https://www.dni.gov/index.php/newsroom/reports-publications/reports-publications-2024/4020-uap-2024" }
      ]
    },
    {
      id: "nasa-2023-uap-report",
      agency: "NASA",
      type: "Report (PDF)",
      title: "NASA: UAP Independent Study Team Final Report (Sept 2023)",
      desc: "NASA independent study report with recommendations for better UAP data collection and analysis.",
      tags: ["NASA", "UAP", "Report", "PDF", "After 1990"],
      dateRange: "after1990",
      img: "https://www.nasa.gov/wp-content/themes/nasa/assets/images/nasa-logo.svg",
      links: [
        { label: "Open PDF", url: "https://science.nasa.gov/wp-content/uploads/2023/09/uap-independent-study-team-final-report.pdf" },
        { label: "NASA UAP page", url: "https://science.nasa.gov/uap/" }
      ]
    },
    {
      id: "usaf-1994-roswell-report",
      agency: "U.S. Air Force",
      type: "Report (PDF)",
      title: "USAF: Report of Air Force Research Regarding the Roswell Incident (1994)",
      desc: "Air Force report describing their research into the Roswell incident. Official DoD-hosted PDF.",
      tags: ["USAF", "Roswell", "Report", "PDF", "After 1990"],
      dateRange: "after1990",
      img: "https://media.defense.gov/2010/Oct/27/2001330219/-1/-1/0/AFD-101027-030.pdf",
      links: [
        { label: "Open PDF", url: "https://media.defense.gov/2021/Jul/13/2002761379/-1/-1/0/REPORT_AF_ROSWELL.PDF" }
      ]
    },
    {
      id: "usaf-roswell-case-closed",
      agency: "U.S. Air Force",
      type: "Report (PDF)",
      title: "USAF: The Roswell Report — Case Closed",
      desc: "Later Air Force report hosted on DoD media. Official PDF.",
      tags: ["USAF", "Roswell", "Report", "PDF", "After 1990"],
      dateRange: "after1990",
      img: "https://media.defense.gov/2010/Oct/27/2001330219/-1/-1/0/AFD-101027-030.pdf",
      links: [
        { label: "Open PDF", url: "https://media.defense.gov/2010/Oct/27/2001330219/-1/-1/0/AFD-101027-030.pdf" }
      ]
    },
    {
      id: "nara-uap-bulk-downloads",
      agency: "NARA",
      type: "Bulk Downloads",
      title: "NARA: Bulk downloads for UAP records (ZIP + JSON metadata)",
      desc: "Digitized and born-digital UAP records are offered as bulk ZIP downloads plus JSON metadata.",
      tags: ["NARA", "UAP", "Bulk", "ZIP", "Metadata", "After 1990"],
      dateRange: "after1990",
      img: "https://www.archives.gov/files/research/topics/uaps/uaps-banner.jpg",
      links: [
        { label: "Open bulk downloads page", url: "https://www.archives.gov/research/catalog/catalog-bulk-downloads/uap-bulk-download" }
      ]
    },

    // ===== PRE-1940 hunt card (search plan) =====
    {
      id: "nara-pre1940-hunt",
      agency: "NARA",
      type: "Pre-1940 search plan",
      title: "Pre-1940 hunting: use record groups that span back to 1900",
      desc: "Pre-1940 items usually won’t say UFO. Use NARA Catalog with 1900–1939 filters and terms like unknown / unidentified / aircraft / aerial / object. Use UAP hub as your map.",
      tags: ["NARA", "Pre-1940", "Search", "Photographs", "Catalog"],
      dateRange: "pre1940",
      img: "https://www.archives.gov/files/research/topics/uaps/uaps-banner.jpg",
      links: [
        { label: "NARA UAP hub", url: "https://www.archives.gov/research/topics/uaps" },
        { label: "NARA Catalog", url: "https://catalog.archives.gov/" }
      ]
    }
  ],

  timeline: [
    {
      date: "1900–1939 (search range)",
      title: "Pre-1940: Use NARA Catalog date filters + “unknown/unidentified aircraft/object” terms",
      tags: ["NARA", "Pre-1940", "Search"],
      dateRange: "pre1940",
      links: [
        { label: "NARA Catalog", url: "https://catalog.archives.gov/" },
        { label: "NARA UAP hub", url: "https://www.archives.gov/research/topics/uaps" }
      ]
    },
    {
      date: "1940s–early 1990s",
      title: "CIA UFO collection spans decades (memos, notes, FOIA releases)",
      tags: ["CIA", "UFO", "Declassified"],
      dateRange: "1940to1990",
      links: [{ label: "CIA collection", url