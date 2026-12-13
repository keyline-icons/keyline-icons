import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SmartphoneRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M9 1L15 1C17.7614 1 20 3.2386 20 6L20 10C20 10.5523 19.5523 11 19 11L11 11C9.3431 11 8 12.3431 8 14L8 21.4641C8 21.8214 7.8094 22.1515 7.5 22.3301C7.1906 22.5088 6.8094 22.5088 6.5 22.3301C4.953 21.437 4 19.7863 4 18L4 6C4 3.2386 6.2386 1 9 1ZM10.5 5C9.9477 5 9.5 5.4477 9.5 6C9.5 6.5523 9.9477 7 10.5 7L13.5 7C14.0523 7 14.5 6.5523 14.5 6C14.5 5.4477 14.0523 5 13.5 5L10.5 5ZM15 13C17.7614 13 20 15.2386 20 18C20 20.7614 17.7614 23 15 23C12.2386 23 10 20.7614 10 18C10 15.2386 12.2386 13 15 13ZM15 16.5C14.1716 16.5 13.5 17.1716 13.5 18C13.5 18.8284 14.1716 19.5 15 19.5C15.8284 19.5 16.5 18.8284 16.5 18C16.5 17.1716 15.8284 16.5 15 16.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
