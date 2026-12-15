import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GlassCapsule({ size = 24, ...props }: IconProps) {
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
      <path d="M12.5 8L16.5 8C20.0899 8 23 10.9101 23 14.5C23 18.0899 20.0899 21 16.5 21L12.5 21C8.9101 21 6 18.0899 6 14.5C6 10.9101 8.9101 8 12.5 8Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M16.5 9L16.5 4L2 4L2 16L7.2085 16M12.5 9L16.5 9C19.5376 9 22 11.4624 22 14.5C22 17.5376 19.5376 20 16.5 20L12.5 20C9.4624 20 7 17.5376 7 14.5C7 11.4624 9.4624 9 12.5 9ZM16.5 12.2087L16.5 16L12.5 16"/>
    </svg>
  )
}
