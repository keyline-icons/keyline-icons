import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Resolution2k({ size = 24, ...props }: IconProps) {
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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 3L22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 4L22 4L22 20L2 20L2 4Z"/>
      <path d="M5.7321 9.9622L5.75 9.867C5.975 8.667 6.875 8 8 8C9.238 8 10.25 9.067 10.25 10.4C10.25 11.467 9.688 12.133 8.9 12.933L5.75 16L11 16M13.75 7.25L13.75 16.75M18.4495 7.7801L13.75 12.96M15.4487 11.0199L18.3513 16.1801" strokeWidth={1.5 * k}/>
    </svg>
  )
}
