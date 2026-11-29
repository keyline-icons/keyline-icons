import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LineTriangleLeftHorizontal({ size = 24, ...props }: IconProps) {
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
      <path d="M3.4471 7.1068L11.4471 11.1055C12.1843 11.474 12.1843 12.526 11.4471 12.8945L3.4471 16.8932C2.7822 17.2255 2 16.742 2 15.9987L2 8.0013C2 7.258 2.7822 6.7745 3.4471 7.1068ZM12 12L22 12"/>
    </svg>
  )
}
