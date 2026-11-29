import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Copyright({ size = 24, ...props }: IconProps) {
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
      <path d="M12 1C18.0753 1 23 5.9247 23 12C23 18.0753 18.0753 23 12 23C5.9247 23 1 18.0753 1 12C1 5.9247 5.9247 1 12 1ZM15 8C14.1345 7.3509 13.0819 7 12 7C9.2386 7 7 9.2386 7 12C7 14.7614 9.2386 17 12 17C13.0819 17 14.1345 16.6491 15 16C15.2518 15.8111 15.4 15.5148 15.4 15.2C15.4 14.6477 14.9523 14.2 14.4 14.2C14.1836 14.2 13.9731 14.2702 13.8 14.4C13.2807 14.7895 12.6491 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C12.6491 9 13.2807 9.2105 13.8 9.6C13.9731 9.7298 14.1836 9.8 14.4 9.8C14.9523 9.8 15.4 9.3523 15.4 8.8C15.4 8.4852 15.2518 8.1889 15 8Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
