import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilePhp({ size = 24, ...props }: IconProps) {
  const k = (Number(props.strokeWidth ?? 2) || 2) / 2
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
      <path d="M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20"/>
      <path d="M2.75 22.25L2.75 15.25L4.553 15.25C5.6741 15.25 6.583 16.1589 6.583 17.28C6.583 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.083 15.25L10.083 22.25M13.9163 15.25L13.9163 22.25M10.083 18.75L13.9163 18.75M17.417 22.25L17.417 15.25L19.22 15.25C20.3411 15.25 21.25 16.1589 21.25 17.28C21.25 18.4011 20.3411 19.31 19.22 19.31L17.417 19.31" strokeWidth={1.5 * k}/>
    </svg>
  )
}
