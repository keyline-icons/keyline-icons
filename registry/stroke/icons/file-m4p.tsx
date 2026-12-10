import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileM4p({ size = 24, ...props }: IconProps) {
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
      <path d="M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20"/>
      <path d="M1.75 22.25L1.75 15.25L4.3462 19.59L6.9423 15.25L6.9423 22.25M10.442 15.25L10.442 20.15L14.596 20.15M13.557 15.25L13.557 22.25M18.096 22.25L18.096 15.25L20.22 15.25C21.3411 15.25 22.25 16.1589 22.25 17.28C22.25 18.4011 21.3411 19.31 20.22 19.31L18.096 19.31" strokeWidth={1.5 * k}/>
    </svg>
  )
}
