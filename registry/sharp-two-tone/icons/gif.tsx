import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Gif({ size = 24, ...props }: IconProps) {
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
      <path d="M8.4214 9.3707L8.316 9.188C8.005 8.6489 7.3706 8.3859 6.7694 8.5469C6.1682 8.7079 5.7501 9.2526 5.75 9.875L5.75 14.125C5.75 14.8844 6.3656 15.5 7.125 15.5C7.8844 15.5 8.5 14.8844 8.5 14.125L8.5 11.6M12 7.75L12 16.25M19 8.5L15.5 8.5L15.5 16.25M15.5 12L18.45 12" strokeWidth={1.5 * k}/>
    </svg>
  )
}
