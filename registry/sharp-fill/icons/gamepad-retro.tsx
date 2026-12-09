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
      <path d="M1 9C1 8.4477 1.4477 8 2 8L22 8C22.5523 8 23 8.4477 23 9L23 21C23 21.5523 22.5523 22 22 22L2 22C1.4477 22 1 21.5523 1 21ZM10 14L10 12L8 12L8 14L6 14L6 16L8 16L8 18L10 18L10 16L12 16L12 14ZM16.6464 13.1464L16.1464 13.6464C16.0527 13.7402 16 13.8674 16 14C16 14.1326 16.0527 14.2598 16.1464 14.3536L16.6464 14.8536C16.7402 14.9473 16.8674 15 17 15C17.1326 15 17.2598 14.9473 17.3536 14.8536L17.8536 14.3536C17.9473 14.2598 18 14.1326 18 14C18 13.8674 17.9473 13.7402 17.8536 13.6464L17.3536 13.1464C17.2598 13.0527 17.1326 13 17 13C16.8674 13 16.7402 13.0527 16.6464 13.1464ZM14.3964 16.1464L13.8964 16.6464C13.8027 16.7402 13.75 16.8674 13.75 17C13.75 17.1326 13.8027 17.2598 13.8964 17.3536L14.3964 17.8536C14.4902 17.9473 14.6174 18 14.75 18C14.8826 18 15.0098 17.9473 15.1036 17.8536L15.6036 17.3536C15.6973 17.2598 15.75 17.1326 15.75 17C15.75 16.8674 15.6973 16.7402 15.6036 16.6464L15.1036 16.1464C15.0098 16.0527 14.8826 16 14.75 16C14.6174 16 14.4902 16.0527 14.3964 16.1464Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M12 9L12 3L19 3"/>
    </svg>
  )
}
