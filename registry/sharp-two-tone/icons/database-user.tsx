import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DatabaseUser({ size = 24, ...props }: IconProps) {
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
      <path d="M20 9L20 4C20 3.4334 19.6931 3.0097 19.3966 2.7372C19.0991 2.4639 18.7189 2.2516 18.3256 2.0823C17.4926 1.7216 16.4085 1.4609 15.1429 1.2782C13.8773 1.0955 12.4399 1 11 1C9.5601 1 8.1227 1.0955 6.8571 1.2782C5.5915 1.4609 4.5074 1.7216 3.674 2.0819C3.2811 2.2516 2.9009 2.4639 2.6034 2.7372C2.3069 3.0097 2 3.4334 2 4L2 20C2 20.5666 2.3069 20.9903 2.6034 21.2628C2.9009 21.5361 3.2811 21.7484 3.6744 21.9177C4.5074 22.2784 5.5915 22.5391 6.8571 22.7218C7.7913 22.8567 8.8192 22.944 9.8725 22.9805L9.9358 21.9972L10 20.9993L10 9Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M17 12C18.1046 12 19 12.8954 19 14C19 15.1046 18.1046 16 17 16C15.8954 16 15 15.1046 15 14C15 12.8954 15.8954 12 17 12ZM13 23L13 22C13 20.8954 13.8954 20 15 20L19 20C20.1046 20 21 20.8954 21 22L21 23Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 4C19 5.1046 15.4184 6 11 6C6.5816 6 3 5.1046 3 4C3 2.8954 6.5816 2 11 2C15.4184 2 19 2.8954 19 4ZM3 4L3 20C3 20.9319 5.5495 21.715 9 21.937L9.9358 21.9972M19 9L19 8L19 4M3 12C3 12.9319 5.5495 13.715 9 13.937L9.9358 13.9972M17 12C18.1046 12 19 12.8954 19 14C19 15.1046 18.1046 16 17 16C15.8954 16 15 15.1046 15 14C15 12.8954 15.8954 12 17 12ZM13 23L13 22C13 20.8954 13.8954 20 15 20L19 20C20.1046 20 21 20.8954 21 22L21 23"/>
    </svg>
  )
}
