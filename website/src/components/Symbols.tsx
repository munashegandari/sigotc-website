// One SVG sprite for the whole site. Icons are referenced with <use href="#i-name" />.
export default function Symbols() {
  return (
    <svg className="symbols" aria-hidden="true">
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6" /></symbol>
      <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></symbol>
      <symbol id="i-factory" viewBox="0 0 24 24"><path d="M3 21V10l6 4v-4l6 4V4h5v17ZM3 21h18M7 17h2M12 17h2M17 17h1" /></symbol>
      <symbol id="i-boxes" viewBox="0 0 24 24"><path d="M3 13h8v8H3ZM13 13h8v8h-8ZM8 3h8v8H8ZM6 13v2M16 13v2M11 3v2" /></symbol>
      <symbol id="i-office" viewBox="0 0 24 24"><path d="M3 21h18M5 21V8h14v13M9 21v-5h6v5M8 11h2M14 11h2M4 5h16" /></symbol>
      <symbol id="i-gear" viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></symbol>
      <symbol id="i-pit" viewBox="0 0 24 24"><path d="M2 20h20M3.5 20 6 16h12l2.5 4M7 16l2.3-3.5h5.4L17 16M10 12.5 11.2 10h1.6l1.2 2.5" /></symbol>
      <symbol id="i-chip" viewBox="0 0 24 24"><path d="M7 7h10v10H7ZM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></symbol>
      <symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3c3.2 4.2 6 7.3 6 11a6 6 0 0 1-12 0c0-3.7 2.8-6.8 6-11ZM9 15a3 3 0 0 0 3 3" /></symbol>
      <symbol id="i-search" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21" /></symbol>
    </svg>
  );
}
