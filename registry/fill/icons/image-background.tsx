import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ImageBackground({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L18 2C20.2092 2 22 3.7908 22 6L22 18C22 20.2092 20.2092 22 18 22L6 22C3.7908 22 2 20.2092 2 18L2 6C2 3.7908 3.7908 2 6 2L12 2ZM12 6C10.067 6 8.5 7.567 8.5 9.5C8.5 11.433 10.067 13 12 13C13.933 13 15.5 11.433 15.5 9.5C15.5 7.567 13.933 6 12 6ZM6 20L18 20C18 17.2386 15.7614 15 13 15L11 15C8.2386 15 6 17.2386 6 20ZM4 6.5858L4 9.4142L9.4142 4L6.5858 4L4 6.5858ZM4 12.5858L4 15.4142L6.7066 12.7076C6.8941 12.5201 6.9995 12.2657 6.9995 12.0005C6.9995 11.4482 6.5518 11.0005 5.9995 11.0005C5.7343 11.0005 5.4799 11.1059 5.2924 11.2934L4 12.5858ZM20 11.4142L20 8.5858L17.294 11.2918C17.1065 11.4793 17.0011 11.7337 17.0011 11.9989C17.0011 12.5512 17.4488 12.9989 18.0011 12.9989C18.2663 12.9989 18.5207 12.8935 18.7082 12.706L20 11.4142ZM19.9323 5.4819C19.7482 4.7937 19.2063 4.2518 18.5181 4.0677L16.9661 5.6197C16.7786 5.8072 16.6732 6.0616 16.6732 6.3268C16.6732 6.8791 17.1209 7.3268 17.6732 7.3268C17.9384 7.3268 18.1928 7.2214 18.3803 7.0339L19.9323 5.4819Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
