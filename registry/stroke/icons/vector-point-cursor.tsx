import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointCursor({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M9 5L13 5C13.5523 5 14 5.4477 14 6L14 10C14 10.5523 13.5523 11 13 11L9 11C8.4477 11 8 10.5523 8 10L8 6C8 5.4477 8.4477 5 9 5ZM2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2M17.1527 21.813L15.1331 15.4692C15.0666 15.2605 15.2652 15.0646 15.4729 15.1338L21.8164 17.2458C22.0515 17.3241 22.0633 17.6522 21.8345 17.7471L19.1248 18.8713C19.0628 18.897 19.0128 18.9449 18.9843 19.0055L17.6524 21.8455C17.5486 22.067 17.2269 22.046 17.1527 21.813Z"/>
    </svg>
  )
}
