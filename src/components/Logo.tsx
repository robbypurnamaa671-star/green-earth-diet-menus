/** App mark: a paper-cut salad bowl. Same artwork as the launcher icon. */
export function Logo({ size = 40 }: { size?: number }) {
  return <img src="./logo.webp" width={size} height={size} alt="" draggable={false} />;
}
