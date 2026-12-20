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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2.2352 9.8437C2.0789 10.5518 2 11.2748 2 12C2 17.5228 6.4772 22 12 22M22 12C22 6.4772 17.5228 2 12 2C9.241 2 6.6046 3.1399 4.7147 5.1499M3.5572 2.315L4.0008 5.42C4.0398 5.6934 4.2931 5.8833 4.5665 5.8443L7.6715 5.4007" strokeOpacity="0.4"/>
      <path d="M12 6V12H17M16 16L22 22M22 16L16 22"/>
    </svg>
  )
}
