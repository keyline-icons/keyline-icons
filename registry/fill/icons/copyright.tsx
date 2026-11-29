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
      <path d="M12 1C18.0753 1 23 5.9247 23 12C23 18.0753 18.0753 23 12 23C5.9247 23 1 18.0753 1 12C1 5.9247 5.9247 1 12 1ZM16.2 6.4C14.9883 5.4912 13.5146 5 12 5C8.134 5 5 8.134 5 12C5 15.866 8.134 19 12 19C13.5146 19 14.9883 18.5087 16.2 17.6C16.4518 17.4111 16.6 17.1148 16.6 16.8C16.6 16.2477 16.1523 15.8 15.6 15.8C15.3836 15.8 15.1731 15.8702 15 16C14.1345 16.6491 13.0819 17 12 17C9.2386 17 7 14.7614 7 12C7 9.2386 9.2386 7 12 7C13.0819 7 14.1345 7.3509 15 8C15.1731 8.1298 15.3836 8.2 15.6 8.2C16.1523 8.2 16.6 7.7523 16.6 7.2C16.6 6.8852 16.4518 6.5889 16.2 6.4Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
