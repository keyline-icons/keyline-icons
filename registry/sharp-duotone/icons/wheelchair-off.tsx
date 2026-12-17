import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WheelchairOff({ size = 24, ...props }: IconProps) {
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
      <path d="M13 4C13 2.9 12.105 2 11 2C9.895 2 9 2.9 9 4C9 5.1 9.895 6 11 6C12.105 6 13 5.1 13 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11 13L11 15L17.101 15L19.054 20.67M13 11L16 11M15.079 19.43L14.694 19.73C13.639 20.55 12.339 21 11 21C8.8309 21 6.9308 19.8476 5.8768 18.1232M5.0896 13.9606C5.3262 12.6056 6.0176 11.4107 7 10.53L7.333 10.23" strokeOpacity="0.4"/>
      <path d="M22.2929 1.7071L1.7071 22.2929"/>
    </svg>
  )
}
