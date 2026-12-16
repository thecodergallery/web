var e=`.number-ticker {
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.number-ticker__window {
  display: inline-block;
  height: 1em;
  overflow: hidden;
}

.number-ticker__reel {
  display: flex;
  flex-direction: column;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.number-ticker__reel > span {
  display: block;
  height: 1em;
  line-height: 1;
  text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  .number-ticker__reel {
    transition: none !important;
  }
}
`;export{e as default};