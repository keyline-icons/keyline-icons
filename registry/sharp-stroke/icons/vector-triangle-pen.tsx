import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorTrianglePen({ size = 24, ...props }: IconProps) {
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
      <path d="M2 2L7 2L7 7L2 7L2 2ZM17 2L22 2L22 7L17 7L17 2ZM2 17L7 17L7 22L2 22L2 17ZM7 4.5L17 4.5M4.5 7L4.5 17M21.4142 16.6329L17.1715 20.8755L13.2189 21.9998L14.3431 18.0471L18.5858 13.8044C18.9609 13.4294 19.4696 13.2186 20 13.2186C21.1046 13.2186 22 14.1141 22 15.2186C22 15.7491 21.7893 16.2578 21.4142 16.6329Z"/>
    </svg>
  )
}
