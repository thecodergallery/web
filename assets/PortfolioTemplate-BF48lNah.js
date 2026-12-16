var e=`.folio-template {
  --fo-bg: var(--cg-bg, #0c0c0d);
  --fo-fg: var(--cg-fg, #f2f1ee);
  --fo-muted: var(--cg-muted, rgba(242, 241, 238, 0.6));
  --fo-line: var(--cg-border, rgba(242, 241, 238, 0.12));
  --fo-card: var(--cg-card, #151517);
  --fo-ink: #0c0c0d;
  --fo-serif: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
  container-type: inline-size;
  position: relative;
  background: var(--fo-bg);
  color: var(--fo-fg);
  font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
}

.folio-template[data-theme='light'] {
  --fo-bg: var(--cg-bg, #efefff);
  --fo-fg: var(--cg-fg, #211b33);
  --fo-muted: var(--cg-muted, rgba(17, 17, 16, 0.6));
  --fo-line: var(--cg-border, rgba(17, 17, 16, 0.12));
  --fo-card: var(--cg-card, #ffffff);
}

.folio-template [data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.8s ease,
    transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.folio-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}

/* ---------- navbar ---------- */
.folio-template__nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px clamp(16px, 4cqi, 48px);
  transition:
    background 0.3s ease,
    backdrop-filter 0.3s ease;
}

.folio-template__nav[data-scrolled] {
  background: color-mix(in srgb, var(--fo-bg) 82%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.folio-template__nav[data-open] {
  background: var(--fo-bg);
}

.folio-template__brand {
  color: inherit;
  text-decoration: none;
}

.folio-template__initials {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--fo-line);
  border-radius: 50%;
  font-family: var(--fo-serif);
  font-size: 15px;
  font-style: italic;
  transition:
    background 0.3s ease,
    color 0.3s ease;
}

.folio-template__brand:hover .folio-template__initials {
  background: var(--fo-fg);
  color: var(--fo-bg);
}

.folio-template__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border: 1px solid var(--fo-line);
  border-radius: 999px;
  font-size: 12px;
  white-space: nowrap;
}

.folio-template__status-dot {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--fo-accent);
}

.folio-template__status-dot::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--fo-accent);
  animation: fo-ping 1.8s ease-out infinite;
}

.folio-template__clock {
  display: none;
  color: var(--fo-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.folio-template__links {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px clamp(16px, 4cqi, 48px) 24px;
  border-bottom: 1px solid var(--fo-line);
  background: var(--fo-bg);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    visibility 0.3s;
}

.folio-template__nav[data-open] .folio-template__links {
  opacity: 1;
  visibility: visible;
  transform: none;
}

.folio-template__link {
  padding: 8px 0;
  color: inherit;
  font-family: var(--fo-serif);
  font-size: 34px;
  text-decoration: none;
}

.folio-template__burger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 40px;
  height: 40px;
  margin-left: auto;
  padding: 0 10px;
  border: 1px solid var(--fo-line);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  box-sizing: border-box;
}

.folio-template__burger-line {
  display: block;
  height: 1.5px;
  background: var(--fo-fg);
  transition: transform 0.3s ease;
}

.folio-template__nav[data-open] .folio-template__burger-line:first-child {
  transform: translateY(3.75px) rotate(45deg);
}

.folio-template__nav[data-open] .folio-template__burger-line:last-child {
  transform: translateY(-3.75px) rotate(-45deg);
}

/* ---------- hero ---------- */
.folio-template__hero {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 18px;
  margin-top: -68px;
  padding: 120px clamp(16px, 4cqi, 48px) clamp(28px, 4cqi, 56px);
  box-sizing: border-box;
}

.folio-template__hello {
  margin: 0;
  color: var(--fo-muted);
  font-family: var(--fo-serif);
  font-size: clamp(1.1rem, 2.4cqi, 1.5rem);
  font-style: italic;
  animation: fo-fade 0.8s ease both;
}

.folio-template__name {
  display: flex;
  flex-direction: column;
  margin: 0;
  font-size: clamp(3.6rem, 19cqi, 15rem);
  font-weight: 800;
  line-height: 0.84;
  letter-spacing: -0.06em;
}

.folio-template__name-row {
  display: flex;
  overflow: hidden;
  padding-bottom: 0.06em;
}

/* Leave room for the outlined descenders inside the animation mask. */
.folio-template__name-row:last-child {
  padding-bottom: 0.26em;
}

.folio-template__char {
  display: inline-block;
  animation: fo-up 1s calc(0.1s + var(--fo-i) * 45ms) cubic-bezier(0.2, 0.9, 0.2, 1) both;
}

.folio-template__char[data-outline] {
  color: transparent;
  -webkit-text-stroke: 1.5px var(--fo-fg);
}

.folio-template__hero-foot {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--fo-line);
}

.folio-template__intro {
  max-width: 30em;
  margin: 0;
  color: var(--fo-muted);
  font-size: clamp(1.05rem, 2cqi, 1.3rem);
  line-height: 1.55;
}

.folio-template__role {
  display: inline-block;
  color: var(--fo-fg);
  font-family: var(--fo-serif);
  font-style: italic;
  animation: fo-swap 0.6s cubic-bezier(0.2, 0.9, 0.2, 1) both;
}

.folio-template__scroll {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: inherit;
  font-size: 14px;
  text-decoration: none;
}

.folio-template__scroll-line {
  position: relative;
  width: 48px;
  height: 1px;
  overflow: hidden;
  background: var(--fo-line);
}

.folio-template__scroll-line::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--fo-accent);
  animation: fo-slide 2s ease-in-out infinite;
}

/* ---------- section basics ---------- */
.folio-template__section {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 10cqi, 128px) clamp(16px, 4cqi, 48px);
}

.folio-template__head {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: clamp(32px, 5cqi, 56px);
}

.folio-template__eyebrow {
  color: var(--fo-accent);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.folio-template__title {
  max-width: 14em;
  margin: 0;
  font-family: var(--fo-serif);
  font-size: clamp(2rem, 6cqi, 3.8rem);
  font-weight: 400;
  line-height: 1.04;
  letter-spacing: -0.02em;
}

.folio-template__muted {
  margin: 0;
  color: var(--fo-muted);
  font-size: 15px;
  line-height: 1.6;
}

/* ---------- stacked work cards ---------- */
.folio-template__stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.folio-template__card {
  position: sticky;
  top: calc(84px + var(--fo-i) * 18px);
  display: grid;
  gap: 22px;
  padding: clamp(18px, 3cqi, 32px);
  border: 1px solid var(--fo-line);
  border-radius: 24px;
  background: var(--fo-card);
  box-shadow: 0 -20px 40px -30px rgba(0, 0, 0, 0.6);
}

.folio-template__card-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.folio-template__card-top {
  display: flex;
  justify-content: space-between;
  color: var(--fo-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.folio-template__card-num {
  color: var(--fo-accent);
}

.folio-template__card-name {
  margin: 0;
  font-size: clamp(1.8rem, 5cqi, 3rem);
  font-weight: 700;
  letter-spacing: -0.04em;
}

.folio-template__card-kind {
  margin: 0;
  color: var(--fo-muted);
  font-size: 14px;
}

.folio-template__card-text {
  max-width: 28em;
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
}

.folio-template__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
}

.folio-template__tag {
  padding: 5px 11px;
  border: 1px solid var(--fo-line);
  border-radius: 999px;
  color: var(--fo-muted);
  font-size: 12px;
}

.folio-template__card-link {
  align-self: flex-start;
  margin-top: 8px;
  color: inherit;
  font-size: 14px;
  text-decoration: underline;
  text-decoration-color: var(--fo-accent);
  text-underline-offset: 5px;
}

.folio-template__screen {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 1fr 1fr;
  gap: 10px;
  aspect-ratio: 16 / 11;
  padding: 14px;
  overflow: hidden;
  border-radius: 16px;
  background: var(--cg-decoration, linear-gradient(140deg, color-mix(in srgb, var(--fo-accent) 70%, #ffffff), color-mix(in srgb, var(--fo-accent) 40%, #1b1b1f)));
  box-sizing: border-box;
}

.folio-template__screen[data-tone='1'] {
  background: var(--cg-decoration, linear-gradient(150deg, #e9e4da, #b9c4b2));
}

.folio-template__screen[data-tone='2'] {
  background: var(--cg-decoration, linear-gradient(160deg, #e7b8a0, #7d4a3a));
}

.folio-template__screen[data-tone='3'] {
  background: var(--cg-decoration, linear-gradient(150deg, #1c2240, #4a5bb0));
}

.folio-template__screen-bar {
  grid-column: 1 / -1;
  height: 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.55);
}

.folio-template__screen-block {
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.35);
  transition: transform 0.6s cubic-bezier(0.2, 0.9, 0.2, 1);
}

.folio-template__screen-block:nth-child(2) {
  grid-row: span 2;
  background: rgba(255, 255, 255, 0.6);
}

.folio-template__card:hover .folio-template__screen-block:nth-child(2) {
  transform: translateY(-6px) scale(1.02);
}

.folio-template__card:hover .folio-template__screen-block:nth-child(4) {
  transform: translateX(6px);
}

/* ---------- skills ---------- */
.folio-template__skills {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px 0;
  overflow: hidden;
  border-top: 1px solid var(--fo-line);
  border-bottom: 1px solid var(--fo-line);
}

.folio-template__skill-row {
  overflow: hidden;
}

.folio-template__skill-track {
  display: flex;
  gap: 14px;
  width: max-content;
  animation: fo-marquee 38s linear infinite;
}

.folio-template__skill-row[data-reverse] .folio-template__skill-track {
  animation-direction: reverse;
}

.folio-template__skill {
  padding: 12px 22px;
  border: 1px solid var(--fo-line);
  border-radius: 999px;
  font-family: var(--fo-serif);
  font-size: clamp(1.1rem, 2.6cqi, 1.6rem);
  white-space: nowrap;
}

.folio-template__skill-row[data-reverse] .folio-template__skill {
  border-color: transparent;
  background: var(--fo-card);
  font-family: inherit;
  font-weight: 600;
}

/* ---------- experience ---------- */
.folio-template__about {
  display: grid;
  gap: 16px;
}

.folio-template__jobs {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--fo-line);
}

.folio-template__job {
  border-bottom: 1px solid var(--fo-line);
}

.folio-template__job-head {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 16px;
  width: 100%;
  padding: 22px 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.folio-template__job-years {
  grid-column: 1;
  color: var(--fo-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.folio-template__job-company {
  grid-column: 1;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.folio-template__job-role {
  grid-column: 1;
  color: var(--fo-muted);
  font-family: var(--fo-serif);
  font-size: 16px;
  font-style: italic;
}

.folio-template__job-icon {
  position: relative;
  grid-column: 2;
  grid-row: 1 / span 3;
  align-self: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--fo-line);
  border-radius: 50%;
  transition:
    background 0.3s ease,
    transform 0.4s ease;
}

.folio-template__job-icon::before,
.folio-template__job-icon::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 12px;
  height: 1.5px;
  background: var(--fo-fg);
  transform: translate(-50%, -50%);
}

.folio-template__job-icon::after {
  transform: translate(-50%, -50%) rotate(90deg);
  transition: transform 0.3s ease;
}

.folio-template__job[data-open] .folio-template__job-icon {
  border-color: var(--fo-accent);
  background: var(--fo-accent);
}

.folio-template__job[data-open] .folio-template__job-icon::before,
.folio-template__job[data-open] .folio-template__job-icon::after {
  background: var(--fo-ink);
}

.folio-template__job[data-open] .folio-template__job-icon::after {
  transform: translate(-50%, -50%) rotate(0deg);
}

.folio-template__job-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.9, 0.2, 1);
}

.folio-template__job[data-open] .folio-template__job-body {
  grid-template-rows: 1fr;
}

.folio-template__job-text {
  min-height: 0;
  max-width: 34em;
  margin: 0;
  overflow: hidden;
  color: var(--fo-muted);
  font-size: 15px;
  line-height: 1.6;
}

.folio-template__job[data-open] .folio-template__job-text {
  padding-bottom: 22px;
}

/* ---------- writing ---------- */
.folio-template__posts {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--fo-line);
}

.folio-template__post {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px 16px;
  padding: 24px 0;
  border-bottom: 1px solid var(--fo-line);
  color: inherit;
  text-decoration: none;
  isolation: isolate;
}

.folio-template__post::before {
  content: '';
  position: absolute;
  inset: 0 -12px;
  z-index: -1;
  border-radius: 14px;
  background: var(--fo-card);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.folio-template__post:hover::before {
  opacity: 1;
}

.folio-template__post-title {
  font-family: var(--fo-serif);
  font-size: clamp(1.3rem, 3.2cqi, 1.9rem);
  line-height: 1.2;
}

.folio-template__post-meta {
  grid-column: 1;
  color: var(--fo-muted);
  font-size: 13px;
}

.folio-template__post-arrow {
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  color: var(--fo-accent);
  font-size: 22px;
  transform: translateX(-6px);
  opacity: 0.4;
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}

.folio-template__post:hover .folio-template__post-arrow {
  transform: none;
  opacity: 1;
}

/* ---------- contact ---------- */
.folio-template__contact {
  padding: clamp(72px, 12cqi, 160px) clamp(16px, 4cqi, 48px);
  border-top: 1px solid var(--fo-line);
}

.folio-template__contact-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
  max-width: 1240px;
  margin: 0 auto;
}

.folio-template__contact-title {
  margin: 0;
  font-size: clamp(2.6rem, 10cqi, 7rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.05em;
}

.folio-template__contact-accent {
  display: block;
  color: var(--fo-accent);
  font-family: var(--fo-serif);
  font-weight: 400;
  font-style: italic;
  letter-spacing: -0.02em;
}

.folio-template__email {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  max-width: 100%;
  padding: 10px 10px 10px 22px;
  border: 1px solid var(--fo-line);
  border-radius: 999px;
  background: var(--fo-card);
  color: inherit;
  font: inherit;
  cursor: pointer;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.folio-template__email:hover {
  border-color: var(--fo-accent);
}

.folio-template__email-text {
  overflow: hidden;
  font-size: clamp(1rem, 2.6cqi, 1.3rem);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.folio-template__email-hint {
  flex-shrink: 0;
  padding: 9px 16px;
  border-radius: 999px;
  background: var(--fo-fg);
  color: var(--fo-bg);
  font-size: 13px;
  font-weight: 600;
  transition: background 0.3s ease;
}

.folio-template__email[data-on] .folio-template__email-hint {
  background: var(--fo-accent);
  color: var(--fo-ink);
}

.folio-template__social {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.folio-template__social-link {
  color: inherit;
  font-size: 15px;
  text-decoration: none;
  background: var(--cg-decoration, linear-gradient(var(--fo-accent), var(--fo-accent))) 0 100% / 0 1px no-repeat;
  transition: background-size 0.3s ease;
}

.folio-template__social-link:hover {
  background-size: 100% 1px;
}

/* ---------- footer ---------- */
.folio-template__footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px clamp(16px, 4cqi, 48px) 32px;
  border-top: 1px solid var(--fo-line);
  color: var(--fo-muted);
  font-size: 13px;
}

.folio-template__footer-name {
  color: var(--fo-fg);
}

.folio-template__top {
  color: inherit;
  text-decoration: none;
}

.folio-template__top:hover {
  color: var(--fo-accent);
}

/* ---------- wider layouts ---------- */
@container (min-width: 600px) {
  .folio-template__clock {
    display: inline;
  }
  .folio-template__hero-foot {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
  .folio-template__card {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: center;
  }
  .folio-template__job-head {
    grid-template-columns: 9em 1fr 1fr auto;
    align-items: center;
  }
  .folio-template__job-years,
  .folio-template__job-company,
  .folio-template__job-role {
    grid-column: auto;
  }
  .folio-template__job-icon {
    grid-column: auto;
    grid-row: auto;
  }
  .folio-template__footer {
    flex-direction: row;
    justify-content: space-between;
  }
}

@container (min-width: 900px) {
  .folio-template__burger {
    display: none;
  }
  .folio-template__links {
    position: static;
    flex-direction: row;
    gap: 26px;
    margin-left: auto;
    padding: 0;
    border-bottom: 0;
    background: transparent;
    opacity: 1;
    visibility: visible;
    transform: none;
  }
  .folio-template__link {
    padding: 0;
    font-family: inherit;
    font-size: 14px;
    background: var(--cg-decoration, linear-gradient(var(--fo-accent), var(--fo-accent))) 0 100% / 0 1px no-repeat;
    transition: background-size 0.3s ease;
  }
  .folio-template__link:hover {
    background-size: 100% 1px;
  }
  .folio-template__about {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 64px;
  }
}

@keyframes fo-ping {
  to {
    transform: scale(2.8);
    opacity: 0;
  }
}

@keyframes fo-fade {
  from {
    opacity: 0;
  }
}

@keyframes fo-up {
  from {
    transform: translateY(105%);
  }
  to {
    transform: none;
  }
}

@keyframes fo-swap {
  from {
    opacity: 0;
    transform: translateY(0.5em);
    filter: blur(6px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: none;
  }
}

@keyframes fo-slide {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}

@keyframes fo-marquee {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .folio-template *,
  .folio-template *::before,
  .folio-template *::after,
  .folio-template [data-reveal] {
    animation: none !important;
    transition: none !important;
  }
  .folio-template [data-reveal] {
    opacity: 1;
    transform: none;
  }
}
`;export{e as default};