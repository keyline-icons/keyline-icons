import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MicStand({ size = 24, ...props }: IconProps) {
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
      <path d="M2.7218 4.2329C4.1119 2.0082 7.0424 1.3316 9.2671 2.7218C10.3859 3.4208 11.161 4.5519 11.4123 5.8412C11.4361 5.9636 11.5049 6.0727 11.605 6.1471L21.3946 13.4122C22.0226 13.8782 22.1871 14.7485 21.7728 15.4116L21.1206 16.4554C20.7062 17.1185 19.8519 17.3521 19.1578 16.992L8.3364 11.378C8.2257 11.3205 8.0975 11.3065 7.977 11.3388C6.708 11.6782 5.3516 11.4773 4.2329 10.7782C2.0082 9.3881 1.3316 6.4576 2.7218 4.2329ZM5.3322 11.2835L10.2031 3.4883M11 12.7598L11 22M6 22L16 22"/>
    </svg>
  )
}
