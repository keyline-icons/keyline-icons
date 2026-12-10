import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareAsterisk({ size = 24, ...props }: IconProps) {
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
      <path d="M18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 6C2 3.7909 3.7909 2 6 2L18 2ZM12 6C11.4477 6 11 6.44772 11 7L11 10L8.59961 8.2002C8.15784 7.869 7.53155 7.95873 7.2002 8.40039C6.86896 8.84221 6.95861 9.46847 7.40039 9.7998L10.334 12L7.40039 14.2002C6.95861 14.5315 6.86896 15.1578 7.2002 15.5996C7.53155 16.0413 8.15784 16.131 8.59961 15.7998L11 13.999L11 17C11 17.5523 11.4477 18 12 18C12.5522 17.9998 13 17.5522 13 17L13 13.999L15.4004 15.7998C15.8422 16.1309 16.4685 16.0413 16.7998 15.5996C17.1309 15.1579 17.0412 14.5315 16.5996 14.2002L13.666 12L16.5996 9.7998C17.0412 9.46847 17.1309 8.84214 16.7998 8.40039C16.4685 7.95868 15.8422 7.86912 15.4004 8.2002L13 10L13 7C13 6.44781 12.5522 6.00015 12 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
