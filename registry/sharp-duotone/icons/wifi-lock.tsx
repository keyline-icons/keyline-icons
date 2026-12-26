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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M6.588 15.6853L7.3333 15.0186C8.0667 14.3626 9.0161 14 10 14C10.3379 14 10.6744 14.0428 11.0015 14.1274L11.7507 14.3212M3.9214 12.7039L4.6667 12.0372C6.1334 10.7253 8.0322 10 10 10C10.7927 10 11.5809 10.1178 12.339 10.3496L12.7374 10.4714M1.6667 9.3538L2 9.0557C4.2001 7.0879 7.0483 6 10 6C11.4491 6 12.8862 6.2625 14.2417 6.7747L14.8989 7.023" strokeOpacity="0.4"/>
      <path d="M11 18C11 18.5523 10.5523 19 10 19C9.4477 19 9 18.5523 9 18C9 17.4477 9.4477 17 10 17C10.5523 17 11 17.4477 11 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14 13C14 12.4477 14.4477 12 15 12L22 12C22.5523 12 23 12.4477 23 13L23 18C23 18.5523 22.5523 19 22 19L15 19C14.4477 19 14 18.5523 14 18Z" fill="currentColor" stroke="none"/>
      <path d="M16.5 13L16.5 11C16.5 9.8954 17.3954 9 18.5 9C19.6046 9 20.5 9.8954 20.5 11L20.5 13"/>
    </svg>
  )
}
