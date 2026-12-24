export default function Portrait() {
  return (
    <figure className="portrait">
      <div className="sun" aria-hidden="true" />
      <svg className="sketch" viewBox="0 0 560 530" fill="none" aria-hidden="true">
        <defs>
          <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.45" fill="currentColor" />
          </pattern>
        </defs>
        <path fill="url(#dots)" d="M408 72h108v108H408zM48 360h96v96H48z" />
        <g stroke="currentColor" strokeLinecap="round">
          <path d="M90 116Q74 98 52 90M111 93q-7-21-17-33M77 143q-22-6-38-3" strokeWidth="5" />
          <path d="M33 341C-31 264 441 117 520 172C536 183 535 193 519 211" strokeWidth="1.8" />
        </g>
      </svg>
      <div className="cutout">
        <img src="/aumansh.webp" alt="Aumansh Vijayendra Gupta" width="1122" height="1402" fetchPriority="high" />
      </div>
      <svg className="sketch foreground" viewBox="0 0 560 530" fill="none" aria-hidden="true">
        <defs>
          <clipPath id="disc"><circle cx="280" cy="288" r="215.6"/></clipPath>
          <g id="orbit">
            <path d="M33 341C65 403 439 301 519 211" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M463 260c2 20 7 26 25 29-18 3-23 9-25 29-3-20-8-26-26-29 18-3 23-9 26-29ZM505 286q1 14 14 15-13 2-14 17-2-15-14-17 12-1 14-15Z" fill="currentColor"/>
          </g>
        </defs>
        <use href="#orbit"/>
        <use href="#orbit" clipPath="url(#disc)" color="white"/>
      </svg>
    </figure>
  )
}
