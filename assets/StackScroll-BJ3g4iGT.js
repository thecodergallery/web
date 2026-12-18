var e=`.stack-scroll {
  display: flex;
  flex-direction: column;
  gap: var(--ss-gap);
}

.stack-scroll__item {
  position: sticky;
}

.stack-scroll__card {
  --ss-scale: 1;
  --ss-dim: 1;
  border-radius: 22px;
  overflow: hidden;
  transform: scale(var(--ss-scale));
  transform-origin: 50% 0;
  filter: brightness(var(--ss-dim));
  box-shadow: 0 -12px 40px -24px rgba(0, 0, 0, 0.5);
  will-change: transform;
}
`;export{e as default};