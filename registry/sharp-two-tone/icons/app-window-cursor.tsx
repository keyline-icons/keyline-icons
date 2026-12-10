import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AppWindowCursor({ size = 24, ...props }: IconProps) {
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
      <path d="M21 2C21.5523 2 22 2.4477 22 3L22 12L19.4414 12L13.8359 10.002C12.7525 9.61589 11.5422 9.88345 10.7227 10.6904C9.90317 11.4976 9.61782 12.7037 9.9873 13.793L12 19.7197L12 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L21 2ZM14.6588 21.3215L11.8823 13.144C11.8471 13.0405 11.8292 12.9319 11.8292 12.8225C11.8292 12.2702 12.2769 11.8225 12.8292 11.8225C12.9436 11.8225 13.0572 11.8422 13.165 11.8806L21.3358 14.7933C21.7341 14.9352 22 15.3124 22 15.7352C22 16.1185 21.7809 16.4681 21.4358 16.6352L18.2713 18.1677L16.4857 21.4751C16.3111 21.7984 15.9732 22 15.6057 22C15.1774 22 14.7966 21.7271 14.6588 21.3215Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 21L3 21L3 3L21 3L21 12M15.6057 21L12.8292 12.8225L21 15.7352L17.5448 17.4084L15.6057 21Z"/>
      <path d="M8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7ZM12 7C12 7.5523 11.5523 8 11 8C10.4477 8 10 7.5523 10 7C10 6.4477 10.4477 6 11 6C11.5523 6 12 6.4477 12 7ZM16 7C16 7.5523 15.5523 8 15 8C14.4477 8 14 7.5523 14 7C14 6.4477 14.4477 6 15 6C15.5523 6 16 6.4477 16 7Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
