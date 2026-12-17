import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Dishwasher({ size = 24, ...props }: IconProps) {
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
      <path d="M7 1L17 1C19.2091 1 21 2.7909 21 5L21 19C21 21.2091 19.2091 23 17 23L7 23C4.7909 23 3 21.2091 3 19L3 5C3 2.7909 4.7909 1 7 1Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M21 6L21 8L3 8L3 6ZM14.8284 18.3284C14.1057 19.0512 13.1043 19.5 12 19.5C9.7908 19.5 8 17.7092 8 15.5C8 14.6346 8.2807 13.7924 8.8 13.1L10.6 10.7C11.3 9.7667 12.7 9.7667 13.4 10.7L15.2 13.1C15.7193 13.7924 16 14.6346 16 15.5C16 16.6043 15.5512 17.6057 14.8284 18.3284Z" fill="currentColor"/>
    </svg>
  )
}
