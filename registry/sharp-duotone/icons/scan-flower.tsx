import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ScanFlower({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 9L3 3L9 3M15 3L21 3L21 9M21 15L21 21L15 21M9 21L3 21L3 15" strokeOpacity="0.4"/>
      <path d="M8.4645 13.5355C9.3682 14.4392 10.6196 15 12 15C14.7614 15 17 12.7614 17 10L17 7C17 6.4477 16.5523 6 16 6C15.7183 6 15.4496 6.1189 15.2601 6.3273L14 7.7134L12.7399 6.3273C12.5504 6.1189 12.2817 6 12 6C11.7183 6 11.4496 6.1189 11.2601 6.3273L10 7.7134L8.7399 6.3273C8.5504 6.1189 8.2817 6 8 6C7.4477 6 7 6.4477 7 7L7 10C7 11.3804 7.5608 12.6318 8.4645 13.5355Z" fill="currentColor" stroke="none"/>
      <path d="M12 14L12 18"/>
    </svg>
  )
}
