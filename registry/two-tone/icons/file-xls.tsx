import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileXls({ size = 24, ...props }: IconProps) {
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
      <path d="M2.75 15.25L6.5833 22.25M6.5833 15.25L2.75 22.25M10.083 15.25L10.083 22.25L13.9163 22.25M21.25 16.533C20.963 15.717 20.196 15.25 19.334 15.25C18.28 15.25 17.417 16.067 17.417 17.117C17.417 19.567 21.25 17.933 21.25 20.383C21.25 21.433 20.388 22.25 19.334 22.25C18.471 22.25 17.705 21.783 17.417 20.967" strokeWidth={1.5 * k}/>
    </svg>
  )
}
