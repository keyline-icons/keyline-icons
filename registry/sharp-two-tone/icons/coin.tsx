import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Coin({ size = 24, ...props }: IconProps) {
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
      <path d="M19.2653 4.447C20.3563 6.4307 21 9.103 21 12C21 14.897 20.3563 17.5693 19.2653 19.553C18.7191 20.546 18.0439 21.3967 17.2505 22.0068C16.4507 22.6219 15.5182 23 14.5 23L9.5 23C8.4818 23 7.5493 22.6219 6.7495 22.0068C5.9561 21.3967 5.2809 20.546 4.7347 19.553C3.6437 17.5693 3 14.897 3 12C3 9.103 3.6437 6.4307 4.7347 4.447C5.2809 3.454 5.9561 2.6033 6.7495 1.9932C7.5493 1.3781 8.4818 1 9.5 1L14.5 1C15.5182 1 16.4507 1.3781 17.2505 1.9932C18.0439 2.6033 18.7191 3.454 19.2653 4.447Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9.5 2C12.5376 2 15 6.4772 15 12C15 17.5228 12.5376 22 9.5 22C6.4624 22 4 17.5228 4 12C4 6.4772 6.4624 2 9.5 2ZM9.5 2L14.5 2C17.5376 2 20 6.4772 20 12C20 17.5228 17.5376 22 14.5 22L9.5 22"/>
    </svg>
  )
}
