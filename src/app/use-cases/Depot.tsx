import styles from "./approach.module.css";

/** A cut-paper loading bay. A recorded scan changes the sky and opens the shutter. */
export function Depot() {
  return (
    <svg className={styles.depot} viewBox="0 0 840 464" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="parcel-sky" x2="0" y2="1">
          <stop stopColor="var(--sky)" />
          <stop offset=".49" stopColor="var(--horizon)" />
          <stop offset=".78" stopColor="#ffdd94" />
        </linearGradient>
        <linearGradient id="parcel-body" x2="0" y2="1">
          <stop stopColor="#ffb456" />
          <stop offset=".48" stopColor="#ff773a" />
          <stop offset="1" stopColor="#cd4528" />
        </linearGradient>
        <path id="pine" d="M0 1v-86l-13 37 7-3-13 26 8-3-12 24 19-6v11zM0-85l12 37-6-3 12 26-7-3L24-4 4-10v11H0z" />
        <g id="wheel">
          <circle r="30" fill="#10182a" />
          <circle r="20" fill="#49526a" />
          <circle r="17" fill="#f3d5ac" />
          <circle r="13" fill="#24304a" />
          <circle r="7" fill="#aaa9a8" />
          <path d="M-22-15a26 26 0 0 1 39-6" fill="none" stroke="#757589" strokeWidth="2" />
        </g>
        <g id="crate">
          <path fill="#d87339" d="M0 0h46v38H0z" />
          <path fill="#ffbf72" d="M0 0h46v5H0zm17 0h10v15H17zm12 24h12v8H29z" />
          <path fill="#a34831" d="M0 0h4v38H0z" />
        </g>
        <pattern id="ridges" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0h10" stroke="#1d293e" strokeWidth="3" />
        </pattern>
      </defs>

      <path fill="url(#parcel-sky)" d="M0 0h840v464H0z" />
      <g fill="none" stroke="#fff3c9" opacity=".45">
        <circle cx="188" cy="163" r="86" />
        <circle cx="188" cy="163" r="102" strokeDasharray="2 6" />
      </g>
      <circle fill="#fff0bc" cx="188" cy="163" r="76" />
      <path fill="#ffe3bb" opacity=".81" d="M0 82h66l70 8H0zM0 111h159l-60-7H31zm196 37h193l-71-7h-80zm97-75h131l-52-6h-45zm111-20h174l-36-4h-94zM24 168h176l-85-6H56z" />
      <path fill="none" stroke="#394159" strokeWidth="2.8" d="M255 92q8-3 14 3 4-10 12-10m7-16q6-3 11 3 4-7 9-8m-34-14q5-2 9 2 2-6 7-6" />
      <path fill="#a06169" d="M0 167 59 155l54 44 51-18 69 27 103-51 32 12 80-59 32 34 62-18 102 71 196-27v148H0z" />
      <path fill="#f0a46c" d="m298 204 150-94-23 34 6 3-31 23 10 1-15 20zm-187-4 53-19-14 15 9-3-19 23z" />
      <path fill="#654d65" d="m0 156 111 68 47-17 52 36 78-36 85 14 171-75 91 13 205 48v100H0z" />
      <path fill="#473e58" d="m0 225 91 26 96-7 86 25 68-32 58 10 68-37 148 30 225 51v38H0z" />
      <g fill="#2b334c">
        {[0, 23, 45, 75, 91, 125, 302, 331, 364, 388, 419, 446, 478, 492].map((x, index) => (
          <use href="#pine" key={x} transform={`translate(${x} 277) scale(${[1.1, .75, .95, .49][index % 4]})`} />
        ))}
        <path d="M0 264h480v64H0z" />
      </g>
      <path d="M0 284h435l-83 32H0z" fill="#f8ae74" />
      <path d="M0 299h189l-48 4H0zm114-10h151l-51 3H97z" fill="#fff2b1" />
      <g stroke="#232b42" fill="none">
        <path strokeWidth="2" d="M-2 97q37 36 82 45 207 127 425 43M-2 113q34 31 82 42 174 119 432 43" />
        <path strokeWidth="7" d="M81 125v214m409-179v147" />
        <path strokeWidth="5" d="M57 142h46m-40 13h35m374 19h36" />
        <path strokeWidth="3" d="M63 135v8m34-8v8m-31 6v6m27-6v6" />
      </g>

      {/* Switchback road and rail */}
      <path fill="#1a293d" d="M0 312h566v48H0z" />
      <path fill="#a35f50" d="M0 336h840v128H0z" />
      <path fill="#354059" d="M0 353h840v111H0z" />
      <path fill="#19263a" d="m0 356 266 7 308 42 266 7v52H0z" />
      <path fill="#eba466" d="m8 411 161-2 28 5H0zm224 6 163 2 22 6-162-3zm282 11 211 5 34 9-216-6z" />
      <path stroke="#cc8e64" strokeWidth="5" d="M0 317h237M19 317v19m62-19v19m62-19v19" />

      {/* North Depot */}
      <path fill="#17253a" d="M728 134V68h8v60zm-2-69 5-20 6 20zm58 58V30h4v98zM765 39h41v4h-41zm7 11h27v4h-27z" />
      <path fill="#bb5939" d="m449 196 159-46v191H449z" />
      <path fill="#e6834c" d="m453 195 146-44v19l-146 44z" />
      <path fill="#242d44" d="m456 228 102-28v42l-102 17z" />
      <path fill="#ffcc82" d="m460 230 14-4v25l-14 3zm19-5 16-5v27l-16 3zm21-6 16-5v29l-16 3zm21-6 16-5v31l-16 3z" />
      <path fill="#f5a161" d="m546 178 148-86 146 86v164H546z" />
      <path fill="#cd643d" d="m546 220 294 24v98H546zM546 177l148-84 146 85v13l-146-81-148 84z" />
      <path fill="#222e45" d="m423 201 138-91 133-35 157 88-2 21-155-87-161 92z" />
      <path fill="#47506a" d="m423 192 138-90 133-27-162 99z" />
      <path fill="none" stroke="#9f7c78" strokeWidth="3" d="m450 187 135-89m-108 83 137-87m-109 81 138-87" />
      <path fill="#ffe3aa" d="M589 164h205v39H589z" />
      <text x="691" y="191" textAnchor="middle" fill="#222d43" fontFamily="sans-serif" fontWeight="900" fontSize="22" letterSpacing="2">NORTH DEPOT</text>
      <path fill="#28344a" d="M585 220h209v122H585z" />
      <path fill="#172236" d="M602 233h174v109H602z" />
      <g data-scan="depot">
        <use href="#crate" x="630" y="300" />
        <use href="#crate" x="679" y="300" />
        <use href="#crate" x="679" y="260" />
        <path fill="#80ffcc" d="M608 232h162v7H608z" />
        <path fill="#80ffcc" opacity=".14" d="m608 239-10 103h182l-10-103z" />
      </g>
      <g data-scan="missing">
        <path fill="#3b4862" d="M602 230h174v108H602z" />
        <path fill="url(#ridges)" d="M602 230h174v108H602z" />
        <path fill="#e29058" d="M602 332h174v6H602z" />
      </g>
      <path fill="#19273b" d="M565 212h248v12H565zm9 125h266v12H574z" />
      <path fill="#ffe59d" d="M585 212h209v4H585zm-17 86h9v50h-9zm233 0h9v50h-9z" />

      {/* Parcel van */}
      <ellipse cx="359" cy="387" rx="222" ry="13" fill="#101929" />
      <path fill="#111b2c" d="M153 344h390v34H153z" />
      <path fill="url(#parcel-body)" d="M151 367v-48l16-13 46-60q8-10 26-10h286q17 0 17 18v113h-44a36 36 0 0 0-72 0H291a36 36 0 0 0-72 0z" />
      <path fill="#ffe7af" d="M205 255q10-20 27-20h294q17 0 18 18H241z" />
      <path fill="#15283d" d="m182 305 39-48h67v48z" />
      <path fill="#40536a" d="m196 298 31-35h34l-30 35z" />
      <path fill="#7c92a2" d="m226 263-28 35h11l28-35zm16 0-28 35h6l28-35z" />
      <path fill="#ffd999" d="M154 318h143v4H154zM310 255h222v4H310zm0 96h222v4H310z" />
      <path stroke="#983d2c" strokeWidth="3" d="M299 253v108m222-101v86M274 315h13" />
      <path fill="#1c293d" d="M181 289h19v13h-19zm7 9h6v14h-6zm-45 57h28v13h-28zm377-2h32v15h-32z" />
      <path fill="#fff3aa" d="M151 326h18v15h-18z" />
      <path fill="#ffe5a8" opacity=".36" d="m150 326-99 1-51 38v12l150-36z" />
      <path fill="#9d302e" d="M529 319h14v18h-14z" />
      <use href="#wheel" x="255" y="365" />
      <use href="#wheel" x="462" y="365" />
      <g fill="none" stroke="#ffe9bf" strokeWidth="5" strokeLinejoin="round">
        <path d="m395 289 30-15 30 15v32l-30 16-30-16zM395 289l30 16 30-16m-30 16v31m-15-54 30 15v13m-94-12h37m-27 13h27m-17 13h17" />
      </g>
      <g fill="#101927">
        <use href="#pine" transform="translate(834 485) scale(2.3)" />
        <use href="#pine" transform="translate(794 495) scale(1.45)" />
        <use href="#pine" transform="translate(16 477) scale(1.45)" />
        <path d="m0 392 122 53 132 16h349l237-57v60H0z" />
      </g>
    </svg>
  );
}
