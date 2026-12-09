import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CableCar({ size = 24, ...props }: IconProps) {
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
      <path d="M12 9H16C18.209 9 20 10.7908 20 13V15V18C20 20.2092 18.209 22 16 22H8C5.791 22 4 20.2092 4 18V15V13C4 10.7908 5.791 9 8 9H12Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M6 13C6 11.8954 6.895 11 8 11H11V14H6V13ZM13 11H16C17.105 11 18 11.8954 18 13V14H13V11ZM11 9V6.2198L1.392 8.1414L1 6.1802L11.804 4.0194C11.808 4.0186 11.812 4.0177 11.817 4.0169L22.633 2L23 3.9662L13 5.8308V9H12H11Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
