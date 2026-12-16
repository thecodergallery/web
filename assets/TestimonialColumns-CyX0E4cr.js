var e=`.testimonial-columns {
  --tc-bg: #121210;
  --tc-fg: #ece8df;
  --tc-muted: rgba(236, 232, 223, 0.62);
  --tc-line: rgba(236, 232, 223, 0.12);
  --tc-card: #1a1a17;
  --tc-tone: #2c2c27;
  container-type: inline-size;
  background: var(--tc-bg);
  color: var(--tc-fg);
}

.testimonial-columns[data-theme='light'] {
  --tc-bg: #fff1d9;
  --tc-fg: #402516;
  --tc-muted: rgba(18, 18, 16, 0.62);
  --tc-line: rgba(18, 18, 16, 0.1);
  --tc-card: #fbfaf6;
  --tc-tone: #e4dfd4;
}

.testimonial-columns__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.testimonial-columns__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.testimonial-columns__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--tc-muted);
}

.testimonial-columns__title {
  margin: 18px 0 0;
  font-size: clamp(2rem, 5cqi, 3.5rem);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.testimonial-columns__text {
  margin: 16px 0 0;
  color: var(--tc-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

/* the moving wall: soft top and bottom edges so cards slide in and out */
.testimonial-columns__wall {
  display: grid;
  gap: 14px;
  height: var(--tc-wall);
  margin-top: clamp(40px, 5cqi, 60px);
  overflow: hidden;
  -webkit-mask-image: linear-gradient(transparent, #000 56px, #000 calc(100% - 56px), transparent);
  mask-image: linear-gradient(transparent, #000 56px, #000 calc(100% - 56px), transparent);
}

.testimonial-columns__col[data-col='1'],
.testimonial-columns__col[data-col='2'] {
  display: none;
}

@container (min-width: 640px) {
  .testimonial-columns__wall {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .testimonial-columns__col[data-col='1'] {
    display: block;
  }
}

@container (min-width: 760px) {
  .testimonial-columns__wall {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .testimonial-columns__col[data-col='2'] {
    display: block;
  }
}

.testimonial-columns__track {
  animation: testimonial-columns-up var(--tc-turn) linear infinite;
}

.testimonial-columns__col[data-col='1'] .testimonial-columns__track {
  animation-duration: calc(var(--tc-turn) * 1.25);
  animation-direction: reverse;
}

.testimonial-columns__col[data-col='2'] .testimonial-columns__track {
  animation-duration: calc(var(--tc-turn) * 0.85);
}

.testimonial-columns__col:hover .testimonial-columns__track {
  animation-play-state: paused;
}

@keyframes testimonial-columns-up {
  to {
    transform: translateY(-50%);
  }
}

.testimonial-columns__card {
  margin: 0 0 14px;
  padding: 24px;
  border: 1px solid var(--tc-line);
  border-radius: 20px;
  background: var(--tc-card);
  transition: border-color 0.25s;
}

.testimonial-columns__card:hover {
  border-color: var(--tc-accent);
}

.testimonial-columns__card blockquote {
  margin: 0;
  font-size: 1rem;
  line-height: 1.55;
}

.testimonial-columns__card figcaption {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
}

.testimonial-columns__card figcaption > span:last-child {
  display: grid;
  gap: 2px;
  font-size: 14px;
}

.testimonial-columns__card small {
  color: var(--tc-muted);
  font-size: 13px;
}

.testimonial-columns__avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--tc-tone);
  color: var(--tc-fg);
  font-size: 13px;
  font-weight: 600;
}

.testimonial-columns__avatar[data-tone='0'] {
  background: var(--tc-accent);
  color: #121210;
}

.testimonial-columns__avatar[data-tone='2'] {
  background: var(--tc-fg);
  color: var(--tc-bg);
}

@media (prefers-reduced-motion: reduce) {
  .testimonial-columns__track {
    animation: none;
  }
  .testimonial-columns__wall {
    height: auto;
    -webkit-mask-image: none;
    mask-image: none;
  }
  .testimonial-columns__card[aria-hidden] {
    display: none;
  }
}
`;export{e as default};