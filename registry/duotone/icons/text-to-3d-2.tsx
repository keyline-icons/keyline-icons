import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TextTo3d2({ size = 24, ...props }: IconProps) {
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
      <path d="M14.1891 7.4148C14.5882 6.8617 15.4118 6.8617 15.8109 7.4148L22.6215 16.8522C23.3514 17.8636 22.9877 19.2889 21.8625 19.827L15.4314 22.9022C15.1586 23.0326 14.8414 23.0326 14.5686 22.9022L8.1375 19.827C7.0123 19.2889 6.6486 17.8636 7.3785 16.8522L14.1891 7.4148Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14 7.6768L14.1891 7.4148C14.5882 6.8617 15.4118 6.8617 15.8109 7.4148L22.6215 16.8522C23.3514 17.8636 22.9877 19.2889 21.8625 19.827L15.4314 22.9022C15.1586 23.0326 14.8414 23.0326 14.5686 22.9022L14 22.6303L14 7.6768Z" fill="currentColor" stroke="none"/>
      <path d="M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9"/>
    </svg>
  )
}
