import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxGrid({ size = 24, ...props }: IconProps) {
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
      <path d="M13.3613 1.3266L21.3613 5.4003C22.3668 5.9123 23 6.9453 23 8.0737L23 15.9263C23 17.0547 22.3668 18.0877 21.3613 18.5997L13.3613 22.6734C12.9396 22.8881 12.4732 23 12 23C11.5268 23 11.0604 22.8881 10.6387 22.6734L2.6387 18.5997C1.6332 18.0877 1 17.0547 1 15.9263L1 8.0737C1 6.9453 1.6332 5.9123 2.6387 5.4003L10.6387 1.3266C11.0604 1.1119 11.5268 1 12 1C12.4732 1 12.9396 1.1119 13.3613 1.3266Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M12 3.118L14.7639 4.5L12 5.882L9.2361 4.5ZM17 5.618L19.7639 7L17 8.382L14.2361 7ZM7 5.618L9.7639 7L7 8.382L4.2361 7ZM12 8.118L14.7639 9.5L12 10.882L9.2361 9.5ZM21 13.618L18 15.118L18 17.882L16 18.882L16 16.118L12 18.118L8 16.118L8 18.882L6 17.882L6 15.118L3 13.618L3 11.382L6 12.882L6 10.118L8 11.118L8 13.882L12 15.882L16 13.882L16 11.118L18 10.118L18 12.882L21 11.382Z" fill="currentColor"/>
    </svg>
  )
}
