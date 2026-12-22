import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AxeBattle({ size = 24, ...props }: IconProps) {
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
      <path d="M12 5.5C14.187 5.5 16.4571 4.8373 17.2939 3.0643C17.3598 2.9246 17.4866 2.8232 17.6373 2.7896C17.7881 2.7561 17.9459 2.7941 18.0649 2.8926C19.5951 4.1597 20 6.385 20 8.5C20 10.615 19.5951 12.8403 18.065 14.1075C17.946 14.206 17.7881 14.244 17.6373 14.2104C17.4866 14.1768 17.3598 14.0754 17.2939 13.9357C16.4571 12.1627 14.187 11.5 12 11.5C9.813 11.5 7.5429 12.1627 6.7061 13.9357C6.6402 14.0754 6.5134 14.1768 6.3627 14.2104C6.2119 14.2439 6.0541 14.2059 5.9351 14.1074C4.4049 12.8403 4 10.615 4 8.5C4 6.385 4.4049 4.1597 5.935 2.8925C6.054 2.794 6.2119 2.756 6.3627 2.7896C6.5134 2.8232 6.6402 2.9246 6.7061 3.0643C7.5429 4.8373 9.813 5.5 12 5.5ZM12 2L12 5.5M12 11.5L12 22"/>
    </svg>
  )
}
