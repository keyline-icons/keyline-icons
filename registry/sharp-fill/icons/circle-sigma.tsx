import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleSigma({ size = 24, ...props }: IconProps) {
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
      <path d="M12 1C17.937 1 23 6.0629 23 12C23 17.937 17.937 23 12 23C6.0629 23 1 17.937 1 12C1 6.0629 6.0629 1 12 1ZM8.84375 6.26562C8.47496 6.26563 8.13593 6.46879 7.96191 6.79395C7.78802 7.11906 7.8072 7.51353 8.01172 7.82031L10.7988 12.002L8.01172 16.1836C7.80735 16.4904 7.78796 16.8849 7.96191 17.21C8.13595 17.535 8.47502 17.7383 8.84375 17.7383L15.6846 17.7383L15.6846 15.7383L10.7119 15.7383L12.833 12.5566C13.0569 12.2208 13.0569 11.7832 12.833 11.4473L10.7119 8.26562L15.6846 8.26562L15.6846 6.26562L8.84375 6.26562Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
