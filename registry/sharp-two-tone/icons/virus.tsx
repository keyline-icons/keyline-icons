import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Virus({ size = 24, ...props }: IconProps) {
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
      <path d="M18.5 12C18.5 15.5899 15.5899 18.5 12 18.5C8.4101 18.5 5.5 15.5899 5.5 12C5.5 8.4101 8.4101 5.5 12 5.5C15.5899 5.5 18.5 8.4101 18.5 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 6.5C15.0376 6.5 17.5 8.9624 17.5 12C17.5 15.0376 15.0376 17.5 12 17.5C8.9624 17.5 6.5 15.0376 6.5 12C6.5 8.9624 8.9624 6.5 12 6.5ZM17.5 12L22 12M22 10L22 14M15.8891 15.8891L19.0711 19.0711M20.0711 18.0711L18.0711 20.0711M12 17.5L12 22M14 22L10 22M8.1109 15.8891L4.9289 19.0711M5.9289 20.0711L3.9289 18.0711M6.5 12L2 12M2 14L2 10M8.1109 8.1109L4.9289 4.9289M3.9289 5.9289L5.9289 3.9289M12 6.5L12 2M10 2L14 2M15.8891 8.1109L19.0711 4.9289M18.0711 3.9289L20.0711 5.9289"/>
      <path d="M12 10.5C12.8284 10.5 13.5 11.1716 13.5 12C13.5 12.8284 12.8284 13.5 12 13.5C11.1716 13.5 10.5 12.8284 10.5 12C10.5 11.1716 11.1716 10.5 12 10.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
