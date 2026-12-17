import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageStar({ size = 24, ...props }: IconProps) {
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
      <path d="M9.7234 19.8057L5.4389 21.8985C4.8104 22.2055 4.0689 21.7889 4.0043 21.0924L3.6081 16.825C1.9807 15.2413 1 13.081 1 11C1 6.1011 6.1264 2 12 2C17.8736 2 23 6.1011 23 11C23 15.8989 17.8736 20 12 20C11.2503 20 10.4661 19.9328 9.7234 19.8057ZM14.585 8.6502L13.8827 8.5941L13.1068 6.7362C12.9203 6.2914 12.4848 6 12 6C11.5156 6 11.0798 6.2911 10.8926 6.7375L10.1173 8.5941L8.1045 8.7548C7.481 8.8046 7 9.3251 7 9.951C7 10.3029 7.1544 10.6361 7.4212 10.8639L8.9512 12.1691L8.4838 14.1204C8.461 14.2154 8.4508 14.3095 8.4508 14.4C8.4508 15.0628 8.988 15.6 9.6508 15.6C9.871 15.6 10.0864 15.5394 10.2744 15.4253L12 14.3756L13.7264 15.4257C13.9136 15.5394 14.129 15.6 14.3492 15.6C15.012 15.6 15.5492 15.0628 15.5492 14.4C15.5492 14.3083 15.5387 14.2152 15.5169 14.1229L15.0489 12.1691L16.5792 10.8636C16.8456 10.6361 17 10.3029 17 9.951C17 9.3251 16.519 8.8046 15.8955 8.7548Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
