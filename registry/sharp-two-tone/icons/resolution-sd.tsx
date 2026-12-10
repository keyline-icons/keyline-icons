import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ResolutionSd({ size = 24, ...props }: IconProps) {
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
      <path d="M10.3021 9.6043L10.2525 9.467C9.9155 8.533 9.0145 8 8.0025 8C6.7655 8 5.7525 8.933 5.7525 10.133C5.7525 12.933 10.2525 11.067 10.2525 13.867C10.2525 15.067 9.2405 16 8.0025 16C6.9895 16 6.0905 15.467 5.7525 14.533L5.7027 14.3955M13.7525 8L16.0025 8C17.2451 8 18.2525 9.0074 18.2525 10.25L18.2525 13.75C18.2525 14.9926 17.2451 16 16.0025 16L13.7525 16Z" strokeWidth={1.5 * k}/>
    </svg>
  )
}
