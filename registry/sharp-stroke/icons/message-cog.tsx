import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageCog({ size = 24, ...props }: IconProps) {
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
      <path d="M14.6667 11C14.6667 12.4728 13.4728 13.6667 12 13.6667C10.5272 13.6667 9.3333 12.4728 9.3333 11C9.3333 9.5272 10.5272 8.3333 12 8.3333C13.4728 8.3333 14.6667 9.5272 14.6667 11ZM14.99 11L17 11M14.1142 13.1142L15.5355 14.5355M12 13.99L12 16M9.8858 13.1142L8.4645 14.5355M9.01 11L7 11M9.8858 8.8858L8.4645 7.4645M12 8.01L12 6M14.1142 8.8858L15.5355 7.4645M4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.5817 6.4772 3 12 3C17.5228 3 22 6.5817 22 11C22 15.4183 17.5228 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624L5 21Z"/>
    </svg>
  )
}
