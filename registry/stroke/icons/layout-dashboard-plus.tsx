import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LayoutDashboardPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M4 3L9 3C9.55228 3 10 3.44772 10 4L10 11C10 11.55228 9.55228 12 9 12L4 12C3.44772 12 3 11.55228 3 11L3 4C3 3.44772 3.44772 3 4 3ZM4 16L9 16C9.55228 16 10 16.44772 10 17L10 20C10 20.55228 9.55228 21 9 21L4 21C3.44772 21 3 20.55228 3 20L3 17C3 16.44772 3.44772 16 4 16ZM15 12L20 12C20.55228 12 21 12.44772 21 13L21 20C21 20.55228 20.55228 21 20 21L15 21C14.44772 21 14 20.55228 14 20L14 13C14 12.44772 14.44772 12 15 12ZM17.5 3L17.5 8M15 5.5L20 5.5"/>
    </svg>
  )
}
