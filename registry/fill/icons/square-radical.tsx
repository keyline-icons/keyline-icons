import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareRadical({ size = 24, ...props }: IconProps) {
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
      <path d="M18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 6C2 3.7909 3.7909 2 6 2L18 2ZM13.3281 7.25C12.6826 7.25007 12.1148 7.66225 11.9092 8.26465L11.873 8.38672L10.5576 13.6602L9.87305 12.1309C9.5174 11.3369 8.57237 11.021 7.81934 11.4092L7.67188 11.4961L6.75781 12.1055C6.29836 12.4118 6.17417 13.0327 6.48047 13.4922C6.78682 13.9517 7.40767 14.0758 7.86719 13.7695L8.28906 13.4873L9.32422 15.7988C9.90655 17.0993 11.8036 16.9314 12.1484 15.5488L13.7188 9.25L16.6875 9.25C17.2398 9.25 17.6875 8.80228 17.6875 8.25C17.6875 7.69772 17.2398 7.25 16.6875 7.25L13.3281 7.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
