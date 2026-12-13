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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M14.1702 7.4419C14.5665 6.8527 15.4335 6.8527 15.8298 7.4419L22.8298 17.8502C23.164 18.3472 22.9894 19.0246 22.4565 19.298L15.4565 22.8897C15.1699 23.0368 14.8301 23.0368 14.5435 22.8897L7.5435 19.298C7.0106 19.0246 6.836 18.3472 7.1702 17.8502L14.1702 7.4419Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14 7.695L14.1702 7.4419C14.5665 6.8527 15.4335 6.8527 15.8298 7.4419L22.8298 17.8502C23.164 18.3472 22.9894 19.0246 22.4565 19.298L15.4565 22.8897C15.1699 23.0368 14.8301 23.0368 14.5435 22.8897L14 22.6108L14 7.695Z" fill="currentColor" stroke="none"/>
      <path d="M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9"/>
    </svg>
  )
}
