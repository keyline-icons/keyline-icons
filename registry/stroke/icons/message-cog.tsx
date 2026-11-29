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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.5817 6.4772 3 12 3C17.5228 3 22 6.5817 22 11C22 15.4183 17.5228 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624L5 21L4.5686 16.353ZM14.6667 11C14.6667 12.4728 13.4728 13.6667 12 13.6667C10.5272 13.6667 9.3333 12.4728 9.3333 11C9.3333 9.5272 10.5272 8.3333 12 8.3333C13.4728 8.3333 14.6667 9.5272 14.6667 11ZM15.5417 11L16 11M14.5043 13.5043L14.8284 13.8284M12 14.5417L12 15M9.4957 13.5043L9.1716 13.8284M8.4583 11L8 11M9.4957 8.4957L9.1716 8.1716M12 7.4583L12 7M14.5043 8.4957L14.8284 8.1716"/>
    </svg>
  )
}
