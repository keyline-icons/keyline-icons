import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Student({ size = 24, ...props }: IconProps) {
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
      <path d="M4.3679 4.0178L11.4714 2.0711C11.8174 1.9763 12.1826 1.9763 12.5286 2.0711L19.6321 4.0178C20.1226 4.1522 20.1226 4.8478 19.6321 4.9822L12.5286 6.9289C12.1826 7.0237 11.8174 7.0237 11.4714 6.9289L4.3679 4.9822C3.8774 4.8478 3.8774 4.1522 4.3679 4.0178ZM14.526 6.3815C14.8355 6.8646 15 7.4263 15 8C15 9.6569 13.6569 11 12 11C10.3431 11 9 9.6569 9 8C9 7.4263 9.1645 6.8646 9.474 6.3815M11 15H13C16.3137 15 19 17.6863 19 21C19 21.5523 18.5523 22 18 22H6C5.44772 22 5 21.5523 5 21C5 17.6863 7.68629 15 11 15ZM4 4.5V10.5"/>
    </svg>
  )
}
