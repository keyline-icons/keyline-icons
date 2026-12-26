import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxVertex({ size = 24, ...props }: IconProps) {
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
      <path d="M23 7.4574L23 17.1523C23 17.5242 22.7937 17.8653 22.4643 18.038L13 23L13 15.3551C14.4457 14.9248 15.5 13.5855 15.5 12C15.5 11.7787 15.4795 11.5623 15.4402 11.3524ZM11 23L1.5357 18.038C1.2063 17.8653 1 17.5242 1 17.1523L1 7.4574L8.5598 11.3524C8.5205 11.5623 8.5 11.7787 8.5 12C8.5 13.5855 9.5543 14.9248 11 15.3551ZM2.0136 5.7298L11.5638 1.1002C11.6998 1.0343 11.8489 1 12 1C12.1511 1 12.3002 1.0343 12.4362 1.1002L21.9864 5.7298L14.5236 9.5749C13.8868 8.9123 12.9916 8.5 12 8.5C11.0084 8.5 10.1132 8.9123 9.4764 9.5749Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M13.5 12C13.5 12.8284 12.8284 13.5 12 13.5C11.1716 13.5 10.5 12.8284 10.5 12C10.5 11.1716 11.1716 10.5 12 10.5C12.8284 10.5 13.5 11.1716 13.5 12Z" fill="currentColor"/>
    </svg>
  )
}
