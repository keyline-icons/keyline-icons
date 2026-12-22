import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CupTogo({ size = 24, ...props }: IconProps) {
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
      <path d="M19.3585 6L18.3675 2.4608C18.127 1.6016 17.3337 1 16.4415 1L7.5585 1C6.6663 1 5.873 1.6016 5.6325 2.4608L4.6415 6L4 6C3.4477 6 3 6.4477 3 7C3 7.4917 3.3548 7.9005 3.8224 7.9843L5.4774 20.3965C5.5762 21.1378 5.945 21.7932 6.4748 22.2571C7.0047 22.721 7.703 23 8.451 23L15.549 23C16.297 23 16.9953 22.721 17.5252 22.2571C18.055 21.7932 18.4238 21.1378 18.5226 20.3965L20.1776 7.9843C20.6452 7.9005 21 7.4917 21 7C21 6.4477 20.5523 6 20 6ZM5.8422 8L18.1578 8L17.8911 10L6.1089 10ZM10.9676 16L8.9657 16L8.7879 12L10.7898 12ZM15.0343 16L13.0324 16L13.2102 12L15.2121 12ZM7.1755 18L16.8245 18L16.5402 20.1321C16.5065 20.3844 16.3853 20.5969 16.2077 20.7524C16.03 20.9079 15.8034 21 15.549 21L8.451 21C8.1966 21 7.97 20.9079 7.7923 20.7524C7.6147 20.5969 7.4935 20.3844 7.4598 20.1321Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
