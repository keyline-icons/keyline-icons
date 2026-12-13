import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TextToMusic({ size = 24, ...props }: IconProps) {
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
      <path d="M11 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 12L11 12L11 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9M11 5L22 5L22 22L5 22L5 12M11.5 14C12.6046 14 13.5 14.8954 13.5 16C13.5 17.1046 12.6046 18 11.5 18C10.3954 18 9.5 17.1046 9.5 16C9.5 14.8954 10.3954 14 11.5 14ZM13.5 16L13.5 9L17.5 11L17.5 14"/>
    </svg>
  )
}
