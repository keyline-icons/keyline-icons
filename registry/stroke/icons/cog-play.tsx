import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CogPlay({ size = 24, ...props }: IconProps) {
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
      <path d="M12 4C16.4182 4 20 7.5818 20 12C20 16.4182 16.4182 20 12 20C7.5818 20 4 16.4182 4 12C4 7.5818 7.5818 4 12 4ZM12 4L12 2M20 12L22 12M12 20L12 22M4 12L2 12M7 3.35L8 5.08M16 18.94L17 20.67M3.3373 7L5.0693 8M18.9257 16L20.6578 17M3.3422 17L5.0743 16M18.9307 8L20.6628 7M7 20.67L8 18.94M16 5.08L17 3.35M11.8472 9.2299L14.274 11.228C14.7598 11.628 14.7598 12.372 14.274 12.772L11.8472 14.7701C11.1948 15.3072 10.2116 14.8432 10.2116 13.9981L10.2116 10.0019C10.2116 9.1568 11.1948 8.6928 11.8472 9.2299Z"/>
    </svg>
  )
}
