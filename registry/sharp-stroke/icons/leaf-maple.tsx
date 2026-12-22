import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LeafMaple({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2C12.9134 3.5898 14.1294 4.9883 15.5625 6.1405C15.0849 7.1959 15.0316 8.3747 15.0628 9.5687C16.3485 8.7789 17.9354 8.4544 19.4332 7.9598C19.5309 8.8356 19.6902 9.7061 19.7875 10.583C20.6477 11.0142 21.3551 11.6874 22 12.4232C20.2645 13.3292 18.8068 14.6912 17.3597 16.0357C17.5394 16.5992 17.6657 17.1793 17.7902 17.7605C15.8613 17.5796 13.9312 17.4121 12 17.258C10.0688 17.4121 8.1387 17.5796 6.2098 17.7605C6.3343 17.1793 6.4606 16.5992 6.6403 16.0357C5.1932 14.6912 3.7355 13.3292 2 12.4232C2.6449 11.6874 3.3523 11.0142 4.2125 10.583C4.3098 9.7061 4.4691 8.8356 4.5668 7.9598C6.0646 8.4544 7.6515 8.7789 8.9372 9.5687C8.9684 8.3747 8.9151 7.1959 8.4375 6.1405C9.8706 4.9883 11.0866 3.5898 12 2ZM12 12.1346L12 13.1346C12 14.5091 12 15.8836 12 17.258C12 19.0302 10.6623 20.4102 9.921 22L9.6518 22.5774"/>
    </svg>
  )
}
