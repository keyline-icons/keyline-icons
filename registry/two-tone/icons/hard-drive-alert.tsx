import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HardDriveAlert({ size = 24, ...props }: IconProps) {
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
      <path d="M1.5774 13.9285L3.187 8.5633C3.8215 6.4483 5.7681 5 7.9761 5L12 5C12.5523 5 13 5.4477 13 6L13 9C13 10.6569 14.3431 12 16 12L18.9999 12C21.209 12 22.9999 13.7909 22.9999 16L22.9999 19C22.9999 21.2091 21.209 23 18.9999 23L4.9999 23C2.7908 23 0.9999 21.2091 0.9999 19L0.9999 16C0.9999 15.9905 1 15.981 1 15.9714C1.0002 15.953 1.0004 15.9345 1.0008 15.9161C1.0158 15.1895 1.2245 14.5104 1.5774 13.9285Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 13L19 13C20.6569 13 22 14.3431 22 16L22 19C22 20.6569 20.6569 22 19 22L5 22C3.3431 22 2 20.6569 2 19L2 16C2 14.3431 3.3431 13 5 13ZM2.4954 14.3486L4.1448 8.8506C4.6524 7.1587 6.2097 6 7.9761 6L12 6M19 2L19 4"/>
      <path d="M19 17.5C19 18.3284 18.3284 19 17.5 19C16.6716 19 16 18.3284 16 17.5C16 16.6716 16.6716 16 17.5 16C18.3284 16 19 16.6716 19 17.5ZM20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
