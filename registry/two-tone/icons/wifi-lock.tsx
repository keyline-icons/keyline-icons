import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WifiLock({ size = 24, ...props }: IconProps) {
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
      <path d="M7.3333 15.0186C8.0667 14.3626 9.0161 14 10 14C10.3379 14 10.6744 14.0428 11.0015 14.1274M4.6667 12.0372C6.1334 10.7253 8.0322 10 10 10C10.7927 10 11.5809 10.1178 12.339 10.3496M2 9.0557C4.2001 7.0879 7.0483 6 10 6C11.4491 6 12.8862 6.2625 14.2417 6.7747" strokeOpacity="0.4"/>
      <path d="M11 18C11 18.5523 10.5523 19 10 19C9.4477 19 9 18.5523 9 18C9 17.4477 9.4477 17 10 17C10.5523 17 11 17.4477 11 18ZM14 14C14 12.8954 14.8954 12 16 12L21 12C22.1046 12 23 12.8954 23 14L23 17C23 18.1046 22.1046 19 21 19L16 19C14.8954 19 14 18.1046 14 17Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15 14C15 13.4477 15.4477 13 16 13L21 13C21.5523 13 22 13.4477 22 14L22 17C22 17.5523 21.5523 18 21 18L16 18C15.4477 18 15 17.5523 15 17L15 14ZM16.5 13L16.5 11C16.5 9.8954 17.3954 9 18.5 9C19.6046 9 20.5 9.8954 20.5 11L20.5 13"/>
    </svg>
  )
}
