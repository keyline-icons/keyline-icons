import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function OrbInfinity({ size = 24, ...props }: IconProps) {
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
      <path d="M23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M22 12C22 17.5228 17.5228 22 12 22C6.4772 22 2 17.5228 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12ZM8 9C7.3509 8.5132 6.5614 8.25 5.75 8.25C3.6789 8.25 2 9.9289 2 12C2 14.0711 3.6789 15.75 5.75 15.75C6.5614 15.75 7.3509 15.4868 8 15L16 9C16.6491 8.5132 17.4386 8.25 18.25 8.25C20.3211 8.25 22 9.9289 22 12C22 14.0711 20.3211 15.75 18.25 15.75C17.4386 15.75 16.6491 15.4868 16 15Z"/>
    </svg>
  )
}
