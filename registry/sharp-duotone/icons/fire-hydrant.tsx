import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FireHydrant({ size = 24, ...props }: IconProps) {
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
      <path d="M13 4.0834L13 1L11 1L11 4.0834C9.7458 4.2948 8.6185 4.8963 7.7574 5.7574C6.8963 6.6185 6.2948 7.7458 6.0834 9L4 9L4 11L6 11L6 14.5L4 14.5L4 13L2 13L2 18L4 18L4 16.5L6 16.5L6 21L3 21L3 23L21 23L21 21L18 21L18 16.5L20 16.5L20 18L22 18L22 13L20 13L20 14.5L18 14.5L18 11L20 11L20 9L17.9166 9C17.7052 7.7458 17.1037 6.6185 16.2426 5.7574C15.3815 4.8963 14.2542 4.2948 13 4.0834Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M13 4.0834L13 1L11 1L11 4.0834C9.7458 4.2948 8.6185 4.8963 7.7574 5.7574C6.8963 6.6185 6.2948 7.7458 6.0834 9L4 9L4 11L20 11L20 9L17.9166 9C17.7052 7.7458 17.1037 6.6185 16.2426 5.7574C15.3815 4.8963 14.2542 4.2948 13 4.0834Z" fill="currentColor"/>
      <path d="M13.5 15.5C13.5 16.3285 12.8285 17 12 17C11.1716 17 10.5 16.3285 10.5 15.5C10.5 14.6716 11.1716 14 12 14C12.8285 14 13.5 14.6716 13.5 15.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
