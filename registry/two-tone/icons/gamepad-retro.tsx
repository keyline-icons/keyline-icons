import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GamepadRetro({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M1 12C1 9.7909 2.7909 8 5 8L19 8C21.2091 8 23 9.7909 23 12L23 18C23 20.2091 21.2091 22 19 22L5 22C2.7909 22 1 20.2091 1 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 12C2 10.3431 3.3431 9 5 9L19 9C20.6569 9 22 10.3431 22 12L22 18C22 19.6569 20.6569 21 19 21L5 21C3.3431 21 2 19.6569 2 18ZM7 15L11 15M9 13L9 17M12 9L12 6C12 4.3431 13.3431 3 15 3L18 3"/>
      <path d="M16.6464 13.1464C16.8417 12.9512 17.1583 12.9512 17.3536 13.1464L17.8536 13.6464C18.0488 13.8417 18.0488 14.1583 17.8536 14.3536L17.3536 14.8536C17.1583 15.0488 16.8417 15.0488 16.6464 14.8536L16.1464 14.3536C15.9512 14.1583 15.9512 13.8417 16.1464 13.6464ZM14.3964 16.1464C14.5917 15.9512 14.9083 15.9512 15.1036 16.1464L15.6036 16.6464C15.7988 16.8417 15.7988 17.1583 15.6036 17.3536L15.1036 17.8536C14.9083 18.0488 14.5917 18.0488 14.3964 17.8536L13.8964 17.3536C13.7012 17.1583 13.7012 16.8417 13.8964 16.6464Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
