import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GamepadDirectional({ size = 24, ...props }: IconProps) {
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
      <path d="M12 1L15 1C15.5523 1 16 1.4477 16 2L16 6C16 6.2652 15.8946 6.5196 15.7071 6.7071L12.7071 9.7071C12.5196 9.8946 12.2652 10 12 10C11.7348 10 11.4804 9.8946 11.2929 9.7071L8.2929 6.7071C8.1054 6.5196 8 6.2652 8 6L8 2C8 1.4477 8.4477 1 9 1ZM23 12L23 15C23 15.5523 22.5523 16 22 16L18 16C17.7348 16 17.4804 15.8946 17.2929 15.7071L14.2929 12.7071C14.1054 12.5196 14 12.2652 14 12C14 11.7348 14.1054 11.4804 14.2929 11.2929L17.2929 8.2929C17.4804 8.1054 17.7348 8 18 8L22 8C22.5523 8 23 8.4477 23 9ZM12 23L9 23C8.4477 23 8 22.5523 8 22L8 18C8 17.7348 8.1054 17.4804 8.2929 17.2929L11.2929 14.2929C11.4804 14.1054 11.7348 14 12 14C12.2652 14 12.5196 14.1054 12.7071 14.2929L15.7071 17.2929C15.8946 17.4804 16 17.7348 16 18L16 22C16 22.5523 15.5523 23 15 23ZM1 12L1 9C1 8.4477 1.4477 8 2 8L6 8C6.2652 8 6.5196 8.1054 6.7071 8.2929L9.7071 11.2929C9.8946 11.4804 10 11.7348 10 12C10 12.2652 9.8946 12.5196 9.7071 12.7071L6.7071 15.7071C6.5196 15.8946 6.2652 16 6 16L2 16C1.4477 16 1 15.5523 1 15Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 2L15 2L15 6L12 9L9 6ZM22 9L22 15L18 15L15 12L18 9ZM15 22L9 22L9 18L12 15L15 18ZM2 15L2 9L6 9L9 12L6 15Z"/>
    </svg>
  )
}
