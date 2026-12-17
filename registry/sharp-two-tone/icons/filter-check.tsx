import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilterCheck({ size = 24, ...props }: IconProps) {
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
      <path d="M2 2L20 2C20.8451 2 21.3092 2.9833 20.7719 3.6357L14 11.8589L14 19C14 19.3788 13.786 19.725 13.4472 19.8944L9.4472 21.8944C8.7823 22.2269 8 21.7434 8 21L8 11.8589L1.2281 3.6357C0.9821 3.337 0.9305 2.9232 1.0956 2.5732C1.2608 2.2233 1.613 2 2 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 3L20 3L13 11.5001L13 19L9 21L9 11.5001L2 3ZM16.7071 15.7071L17 16L18.6667 17.6667L22 14.3333L22.2929 14.0404"/>
    </svg>
  )
}
