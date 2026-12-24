var e=`/* VelocityMarquee: the shared parts are enough. */
/* The words take your page's text colour, so the strip follows it too. */
[data-mech] [data-m~='belt'] {
  border-color: color-mix(in srgb, currentColor 30%, transparent);
  /* Dark glass under light words, light glass under dark ones. */
  background: oklch(from currentColor clamp(0, (0.6 - l) * 1000, 1) 0 0 / 0.6);
}
`;export{e as default};