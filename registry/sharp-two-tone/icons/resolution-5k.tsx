import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Resolution5k({ size = 24, ...props }: IconProps) {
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
      <path d="M10.775 8L6.2 8L5.862 11.6C6.425 11.2 7.1 10.933 7.887 10.933C9.238 10.933 10.25 12 10.25 13.467C10.25 14.933 9.238 16 7.887 16C6.987 16 6.2 15.467 5.75 14.667L5.6486 14.4869M13.75 7.25L13.75 16.75M18.4495 7.7801L13.75 12.96M15.4487 11.0199L18.3513 16.1801" strokeWidth={1.5 * k}/>
    </svg>
  )
}
