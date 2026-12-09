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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M1 9C1 8.4477 1.4477 8 2 8L22 8C22.5523 8 23 8.4477 23 9L23 21C23 21.5523 22.5523 22 22 22L2 22C1.4477 22 1 21.5523 1 21Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 9L22 9L22 21L2 21ZM6 15L12 15M9 12L9 18M12 9L12 3L19 3"/>
      <path d="M16.6464 13.1464C16.8417 12.9512 17.1583 12.9512 17.3536 13.1464L17.8536 13.6464C18.0488 13.8417 18.0488 14.1583 17.8536 14.3536L17.3536 14.8536C17.1583 15.0488 16.8417 15.0488 16.6464 14.8536L16.1464 14.3536C15.9512 14.1583 15.9512 13.8417 16.1464 13.6464ZM14.3964 16.1464C14.5917 15.9512 14.9083 15.9512 15.1036 16.1464L15.6036 16.6464C15.7988 16.8417 15.7988 17.1583 15.6036 17.3536L15.1036 17.8536C14.9083 18.0488 14.5917 18.0488 14.3964 17.8536L13.8964 17.3536C13.7012 17.1583 13.7012 16.8417 13.8964 16.6464Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
