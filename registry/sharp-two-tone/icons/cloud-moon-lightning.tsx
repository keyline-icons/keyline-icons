import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CloudMoonLightning({ size = 24, ...props }: IconProps) {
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
      <path d="M8.5 1C8.8843 1 9.2358 1.2201 9.4023 1.5664C9.5689 1.9129 9.5213 2.3248 9.2813 2.625C8.7673 3.2674 8.4884 4.0656 8.4883 4.8887C8.4883 5.5615 8.6744 6.2216 9.0273 6.793C9.2492 7.1521 9.2202 7.6113 8.957 7.9414L8.8994 8.0127C8.7219 8.2119 8.5561 8.4213 8.4004 8.6387L6.2832 11.291C5.5626 11.8606 4.9753 12.5913 4.5771 13.4297L4.5 13.5273C4.318 13.7555 4.0456 13.892 3.7539 13.9023C3.4624 13.9125 3.182 13.7966 2.9844 13.582C1.7096 12.1975 1 10.383 1 8.5C1 4.3577 4.3577 1 8.5 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 18.887L8.5 18.598C7.572 18.062 7 17.072 7 16C7 14.343 8.343 13 10 13C10 10.515 12.015 8.5 14.5 8.5C16.985 8.5 19 10.515 19 13C20.657 13 22 14.343 22 16C22 17.072 21.428 18.062 20.5 18.598L20 18.887" strokeOpacity="0.4"/>
      <path d="M4.016 13.226L3.719 12.904C2.614 11.704 2 10.132 2 8.5C2 4.91 4.91 2 8.5 2C7.844 2.82 7.487 3.839 7.487 4.889C7.487 5.747 7.725 6.588 8.176 7.318L8.469 7.793M15.7929 15.7071L12.5 19H16.5L13.2071 22.2929"/>
    </svg>
  )
}
