import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MailKey({ size = 24, ...props }: IconProps) {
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
      <path d="M2 5C2 3.3431 3.3432 2 5 2L19 2C20.6569 2 22 3.3431 22 5L12.7071 9C12.2846 9.2817 11.7154 9.2817 11.2929 9Z" fill="currentColor" stroke="none"/>
      <path d="M10 18L5 18C3.3432 18 2 16.6569 2 15L2 5C2 3.3431 3.3432 2 5 2L19 2C20.6569 2 22 3.3431 22 5L22 10M2 5L11.2929 9C11.7154 9.2817 12.2846 9.2817 12.7071 9L22 5M18 20C18 21.1046 17.1046 22 16 22C14.8954 22 14 21.1046 14 20C14 18.8954 14.8954 18 16 18C17.1046 18 18 18.8954 18 20ZM17.4142 18.5858L21.5 14.5M20.4393 15.5607L22 17.1214"/>
    </svg>
  )
}
