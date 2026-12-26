import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilterSort({ size = 24, ...props }: IconProps) {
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
      <path d="M1.5786 5.405C1.012 4.831 0.8457 3.9728 1.1567 3.2286C1.4678 2.4845 2.1954 2 3.002 2L18.998 2C19.8046 2 20.5322 2.4845 20.8433 3.2286C21.1543 3.9728 20.988 4.831 20.4214 5.405L14 11.9104L14 18.4997C14 19.1296 13.7033 19.7226 13.1992 20.1003L11.1992 21.5988C10.5931 22.0529 9.7825 22.1257 9.1051 21.7868C8.4278 21.448 8 20.7556 8 19.9982L8 11.9104Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2.2903 4.7025C1.6666 4.0707 2.1142 3 3.002 3L18.998 3C19.8858 3 20.3334 4.0707 19.7097 4.7025L13.2883 11.2079C13.1036 11.3951 13 11.6474 13 11.9104L13 18.4997C13 18.8146 12.8516 19.1112 12.5996 19.3L10.5996 20.7985C9.9403 21.2925 9 20.822 9 19.9982L9 11.9104C9 11.6474 8.8964 11.3951 8.7117 11.2079L2.2903 4.7025C1.6666 4.0707 2.1142 3 3.002 3ZM18 12.5L22 12.5M18 16.5L21 16.5M18 20.5L20 20.5"/>
    </svg>
  )
}
