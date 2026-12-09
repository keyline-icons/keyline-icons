import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Moonrise({ size = 24, ...props }: IconProps) {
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
      <path d="M14 12C14 15.3137 11.3137 18 8 18C4.6863 18 2 15.3137 2 12C2 8.6863 4.6863 6 8 6C6.6412 7.6985 6.7768 10.1471 8.3149 11.6851C9.8529 13.2232 12.3015 13.3588 14 12ZM18 10L18 2M14.2071 5.7929L18 2L21.7929 5.7929M1 22L23 22" fill="none"/>
    </svg>
  )
}
