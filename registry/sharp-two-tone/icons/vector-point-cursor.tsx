import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointCursor({ size = 24, ...props }: IconProps) {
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
      <path d="M8 4L14 4C14.5523 4 15 4.4477 15 5L15 11C15 11.5523 14.5523 12 14 12L8 12C7.4477 12 7 11.5523 7 11L7 5C7 4.4477 7.4477 4 8 4ZM18.8223 15.2779L22.3358 16.5304C22.7341 16.6723 23 17.0495 23 17.4723C23 17.8556 22.7809 18.2053 22.4358 18.3723L19.755 19.6705L18.2408 22.4751C18.0663 22.7984 17.7284 23 17.3609 23C16.9325 23 16.5517 22.7271 16.414 22.3215L14.0262 15.2888C13.991 15.1853 13.9731 15.0766 13.9731 14.9673C13.9731 14.415 14.4208 13.9673 14.9731 13.9673C15.0875 13.9673 15.2011 13.9869 15.3089 14.0254L18.8223 15.2779Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 5L14 5L14 11L8 11L8 5ZM2 17L2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2L22 1M17.3609 22L14.9731 14.9673L22 17.4723L19.0285 18.9112L17.3609 22Z"/>
    </svg>
  )
}
