import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointPen({ size = 24, ...props }: IconProps) {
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
      <path d="M9 5L13 5C13.5523 5 14 5.4477 14 6L14 10C14 10.5523 13.5523 11 13 11L9 11C8.4477 11 8 10.5523 8 10L8 6C8 5.4477 8.4477 5 9 5ZM2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2M21.4142 16.6329L17.255 20.792C17.2001 20.8469 17.1332 20.8883 17.0596 20.9128L13.8776 21.9735C13.4867 22.1038 13.1149 21.7319 13.2452 21.341L14.3058 18.159C14.3304 18.0854 14.3717 18.0185 14.4266 17.9636L18.5858 13.8044C18.9609 13.4294 19.4696 13.2186 20 13.2186C21.1046 13.2186 22 14.1141 22 15.2186C22 15.7491 21.7893 16.2578 21.4142 16.6329Z"/>
    </svg>
  )
}
