import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Portrait({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4 6C4 3.2386 6.2386 1 9 1L15 1C17.7614 1 20 3.2386 20 6L20 18C20 20.7614 17.7614 23 15 23L9 23C6.2386 23 4 20.7614 4 18L4 6Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M12 7C13.6569 7 15 8.3431 15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.3431 10.3431 7 12 7ZM7 20.2361L7 20C7 17.2386 9.2386 15 12 15C14.7614 15 17 17.2386 17 20L17 20.2361C16.45 20.728 15.7379 21 15 21L9 21C8.2621 21 7.55 20.728 7 20.2361Z" fill="currentColor"/>
    </svg>
  )
}
