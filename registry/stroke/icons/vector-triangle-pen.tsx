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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 2L6 2C6.5523 2 7 2.4477 7 3L7 6C7 6.5523 6.5523 7 6 7L3 7C2.4477 7 2 6.5523 2 6L2 3C2 2.4477 2.4477 2 3 2ZM18 2L21 2C21.5523 2 22 2.4477 22 3L22 6C22 6.5523 21.5523 7 21 7L18 7C17.4477 7 17 6.5523 17 6L17 3C17 2.4477 17.4477 2 18 2ZM3 17L6 17C6.5523 17 7 17.4477 7 18L7 21C7 21.5523 6.5523 22 6 22L3 22C2.4477 22 2 21.5523 2 21L2 18C2 17.4477 2.4477 17 3 17ZM7 4.5L17 4.5M4.5 7L4.5 17M21.4142 16.6329L17.255 20.792C17.2001 20.8469 17.1332 20.8883 17.0596 20.9128L13.8776 21.9735C13.4867 22.1038 13.1149 21.7319 13.2452 21.341L14.3058 18.159C14.3304 18.0854 14.3717 18.0185 14.4266 17.9636L18.5858 13.8044C18.9609 13.4294 19.4696 13.2186 20 13.2186C21.1046 13.2186 22 14.1141 22 15.2186C22 15.7491 21.7893 16.2578 21.4142 16.6329Z"/>
    </svg>
  )
}
