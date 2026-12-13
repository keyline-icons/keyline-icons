import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M9 7L13 7C13.5523 7 14 7.4477 14 8L14 12C14 12.5523 13.5523 13 13 13L9 13C8.4477 13 8 12.5523 8 12L8 8C8 7.4477 8.4477 7 9 7ZM2 18C2 14 4.5 10 8 10M14 10C18 10 22 8 22 4M19 14L19 20M16 17L22 17"/>
    </svg>
  )
}
