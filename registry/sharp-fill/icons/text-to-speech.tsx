import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TextToSpeech({ size = 24, ...props }: IconProps) {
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
      <path d="M11 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 12L11 12L11 4ZM10.5 13.5L8.5 13.5L8.5 16.5L10.5 16.5L10.5 13.5ZM14.5 8.5L12.5 8.5L12.5 18.5L14.5 18.5L14.5 8.5ZM18.5 10.5L16.5 10.5L16.5 16.5L18.5 16.5L18.5 10.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9"/>
    </svg>
  )
}
