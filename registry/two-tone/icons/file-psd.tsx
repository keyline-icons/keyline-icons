import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilePsd({ size = 24, ...props }: IconProps) {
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
      <path d="M2.75 22.25L2.75 15.25L4.553 15.25C5.6741 15.25 6.5829 16.1589 6.5829 17.28C6.5829 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M13.9158 16.533C13.6288 15.717 12.8618 15.25 11.9998 15.25C10.9459 15.25 10.0829 16.067 10.0829 17.117C10.0829 19.567 13.9158 17.933 13.9158 20.383C13.9158 21.433 13.0538 22.25 11.9998 22.25C11.1368 22.25 10.3699 21.783 10.0829 20.967M17.4167 15.25L19.3334 15.25C20.3919 15.25 21.25 16.1081 21.25 17.1667L21.25 20.3333C21.25 21.3919 20.3919 22.25 19.3334 22.25L17.4167 22.25Z" strokeWidth={1.5 * k}/>
    </svg>
  )
}
