import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClapperboardOff({ size = 24, ...props }: IconProps) {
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
      <path d="M21.6446 21.7646C21.4705 21.9115 21.2456 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 9L8.88 9ZM6.1249 6.2449L5.8229 7L2 7L2 3C2 2.7544 2.0885 2.5295 2.2354 2.3554ZM12.6569 9L22 9L22 18.3431ZM8.7427 5.0858L9.4285 3.3714L9.977 2L12 2L12.3229 2L12.0715 2.6286L10.4183 6.7614ZM5.6569 2L7.8229 2L7.5715 2.6286L7.2041 3.5472ZM14.477 2L16.8229 2L16.5715 2.6286L14.8229 7L12.4771 7L13.9285 3.3714ZM18.977 2L21 2C21.5523 2 22 2.4477 22 3L22 7L16.9771 7L18.4285 3.3714Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
