import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ShuttleSpace({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2C13.7339 2 14.6763 3.7863 15.3 5.5C15.71 6.6264 16 7.8006 16 9L16 11.8398C16 11.944 16.0326 12.0456 16.0931 12.1304L20.9069 18.8696C20.9674 18.9544 21 19.056 21 19.1602L21 20C21 20.2761 20.7761 20.5 20.5 20.5L16.5 20.5C16.2239 20.5 16 20.7239 16 21L16 21.5C16 21.7761 15.7761 22 15.5 22L12 22L8.5 22C8.2239 22 8 21.7761 8 21.5L8 21C8 20.7239 7.7761 20.5 7.5 20.5L3.5 20.5C3.2239 20.5 3 20.2761 3 20L3 19.1602C3 19.056 3.0326 18.9544 3.0931 18.8696L7.9069 12.1304C7.9674 12.0456 8 11.944 8 11.8398L8 9C8 7.8006 8.29 6.6264 8.7 5.5C9.3237 3.7863 10.2661 2 12 2ZM12 14.5L12 22"/>
    </svg>
  )
}
