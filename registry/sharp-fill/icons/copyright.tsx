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
      <path d="M12 1C17.9372 1 23 6.0628 23 12C23 17.9372 17.9372 23 12 23C6.0628 23 1 17.9372 1 12C1 6.0628 6.0628 1 12 1ZM16.6 6.7L16.2 6.4C14.9883 5.4912 13.5146 5 12 5C8.134 5 5 8.134 5 12C5 15.866 8.134 19 12 19C13.5146 19 14.9883 18.5087 16.2 17.6L16.6 17.3L15.4 15.7L15 16C14.1345 16.6491 13.0819 17 12 17C9.2386 17 7 14.7614 7 12C7 9.2386 9.2386 7 12 7C13.0819 7 14.1345 7.3509 15 8L15.4 8.3Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
