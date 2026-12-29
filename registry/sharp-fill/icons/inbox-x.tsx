import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function InboxX({ size = 24, ...props }: IconProps) {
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
      <path d="M2 13L8 13L10 16L14 16L16 13L22 13L22 19C22 19.5523 21.552 20 21 20L3 20C2.448 20 2 19.5523 2 19Z" fill="currentColor" stroke="none"/>
      <path d="M18.6025 6.6133L22 12.1534L22 20L2 20L2 12.1534L5.3975 6.6133M2 13L8 13L10 16L14 16L16 13L22 13M9.2071 3.7071L14.7929 9.2929M14.7929 3.7071L9.2071 9.2929"/>
    </svg>
  )
}
