import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HistoryX({ size = 24, ...props }: IconProps) {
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
      <path d="M2.4508 8.8672L2.2352 9.8437C2.0789 10.5518 2 11.2748 2 12C2 17.5228 6.4772 22 12 22H13M22 13V12C22 6.4772 17.5228 2 12 2C9.241 2 6.6046 3.1399 4.7147 5.1499L4.2582 5.6354M3.4346 1.4564L4.0714 5.9149L8.5301 5.2781" strokeOpacity="0.4"/>
      <path d="M12 5V12H18M15.707 15.707L22.293 22.293M22.293 15.707L15.707 22.293"/>
    </svg>
  )
}
