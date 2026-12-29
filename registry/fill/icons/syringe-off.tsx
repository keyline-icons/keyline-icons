import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SyringeOff({ size = 24, ...props }: IconProps) {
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
      <path d="M14.8284 14.8284L10.8076 18.8492C10.245 19.4119 9.4819 19.7279 8.6863 19.7279C7.8906 19.7279 7.1276 19.4119 6.565 18.8492L5.1508 17.435C4.5881 16.8724 4.2721 16.1094 4.2721 15.3137C4.2721 14.5181 4.5881 13.755 5.1508 13.1924L9.1716 9.1716ZM13.2218 5.1213C13.4093 4.9338 13.6637 4.8284 13.9289 4.8284C14.1941 4.8284 14.4485 4.9338 14.636 5.1213L18.8787 9.364C19.0662 9.5515 19.1716 9.8059 19.1716 10.0711C19.1716 10.3363 19.0662 10.5907 18.8787 10.7782L17.6569 12C17.2663 12.3905 16.6332 12.3905 16.2427 12L12 7.7573C11.6095 7.3668 11.6095 6.7337 12 6.3431Z" fill="currentColor" stroke="none"/>
      <path d="M6.565 17.435L3 21M12.5147 4.4142L16.0502 7.9498L18.8787 5.1213M16.7574 3L21 7.2426M16.0502 7.9498L19.5858 11.4853M2 2L22 22"/>
    </svg>
  )
}
