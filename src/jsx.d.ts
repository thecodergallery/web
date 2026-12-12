declare module '*.jsx' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Component: (props: any) => import('react').ReactNode;
  export default Component;
}
