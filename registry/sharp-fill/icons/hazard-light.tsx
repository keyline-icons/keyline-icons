import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HazardLight({ size = 24, ...props }: IconProps) {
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
      <path d="M8.7328 3.8869C10.2061 1.3716 13.7947 1.3715 15.268 3.8869L22.4623 16.172C23.9502 18.7134 22.1759 21.9998 19.1947 22.0002L4.8061 22.0002C1.8245 22.0001 0.0502 18.7136 1.5385 16.172ZM12 18L15.408 18C16.1794 18 16.8107 17.5746 17.1431 16.9947C17.4756 16.4147 17.5237 15.6551 17.1339 14.9894L13.7259 9.1694C13.3402 8.5107 12.6632 8.18 12 8.18C11.3368 8.18 10.6598 8.5107 10.2742 9.1694L6.866 14.9894C6.4763 15.6551 6.5244 16.4147 6.8569 16.9947C7.1893 17.5746 7.8206 18 8.592 18ZM12 16L8.592 16C8.5841 16 8.5873 15.9989 8.5905 15.9981C8.5905 16.0045 8.588 16.0068 8.592 16L12 10.18C12.0039 10.1735 12.0032 10.1767 12.0023 10.1796C11.9968 10.1767 11.9961 10.1735 11.9999 10.18L15.4081 16C15.412 16.0068 15.4095 16.0045 15.4071 16.0023C15.4127 15.9989 15.4159 16 15.408 16Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
