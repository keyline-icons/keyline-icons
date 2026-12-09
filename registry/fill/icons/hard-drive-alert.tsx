import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HardDriveAlert({ size = 24, ...props }: IconProps) {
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
      <path d="M4.2213 12.0758C4.4731 12.0261 4.7335 12 5 12L19 12C21.2091 12 23 13.7909 23 16L23 19C23 21.2091 21.2091 23 19 23L5 23C2.7909 23 1 21.2091 1 19L1 16C1 15.2418 1.211 14.5329 1.5774 13.9287L3.187 8.5632C3.2926 8.2113 3.4347 7.8773 3.6087 7.5652C3.7826 7.2531 3.9881 6.9632 4.2202 6.6993C4.4523 6.4353 4.711 6.1972 4.9915 5.9885C5.2719 5.7799 5.5743 5.6005 5.8938 5.454C6.2134 5.3075 6.5501 5.194 6.899 5.1171C7.2479 5.0402 7.6087 5 7.9761 5L12 5C12.5523 5 13 5.4477 13 6C13 6.5523 12.5523 7 12 7L7.9761 7C7.7547 7 7.5383 7.0242 7.3295 7.0702C7.1206 7.1163 6.9189 7.1843 6.7272 7.2721C6.5355 7.36 6.3539 7.4677 6.1853 7.5931C6.0168 7.7186 5.8614 7.8616 5.7221 8.0199C5.5829 8.1783 5.4598 8.3519 5.3557 8.5388C5.2516 8.7256 5.1662 8.9259 5.1026 9.138ZM19 17.5C19 16.6716 18.3284 16 17.5 16C16.6716 16 16 16.6716 16 17.5C16 18.3284 16.6716 19 17.5 19C18.3284 19 19 18.3284 19 17.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M19 2L19 4"/>
      <path d="M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
