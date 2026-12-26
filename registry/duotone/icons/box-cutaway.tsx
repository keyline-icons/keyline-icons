import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxCutaway({ size = 24, ...props }: IconProps) {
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
      <path d="M11 23L2.6387 18.5997C1.6332 18.0877 1 17.0547 1 15.9263L1 8.0737C1 7.9252 1.011 7.7784 1.0323 7.6342L6 10.118L6 14.5C6 14.8788 6.214 15.225 6.5528 15.3944L11 17.618ZM13 23L21.3613 18.5997C22.3668 18.0877 23 17.0547 23 15.9263L23 8.0737C23 7.9252 22.989 7.7784 22.9677 7.6342L18 10.118L18 14.5C18 14.8788 17.786 15.225 17.4472 15.3944L13 17.618ZM13 8.618L16 10.118L16 12.882L13 11.382ZM11 8.618L11 11.382L8 12.882L8 10.118Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M1.9684 5.8662C2.1667 5.6836 2.3914 5.5262 2.6387 5.4003L10.6387 1.3266C11.0604 1.1119 11.5268 1 12 1C12.4732 1 12.9396 1.1119 13.3613 1.3266L21.3613 5.4003C21.6086 5.5262 21.8333 5.6836 22.0316 5.8662L17 8.382L12.4472 6.1056C12.3084 6.0361 12.1552 6 12 6C11.8448 6 11.6916 6.0361 11.5528 6.1056L7 8.382ZM12 13.118L14.7639 14.5L12 15.882L9.2361 14.5Z" fill="currentColor"/>
    </svg>
  )
}
