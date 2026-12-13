import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CameraX({ size = 24, ...props }: IconProps) {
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
      <path d="M1 9C1 6.7909 2.7909 5 5 5L7 5L7.9 3.8C8.2777 3.2964 8.8705 3 9.5 3L14.5 3C15.1295 3 15.7223 3.2964 16.1 3.8L17 5L19 5C21.2091 5 23 6.7909 23 9L23 17C23 19.2091 21.2091 21 19 21L5 21C2.7909 21 1 19.2091 1 17L1 9ZM13.4142 13L15.7071 10.7071C15.8946 10.5196 16 10.2652 16 10C16 9.4477 15.5523 9 15 9C14.7348 9 14.4804 9.1054 14.2929 9.2929L12 11.5858L9.7071 9.2929C9.5196 9.1054 9.2652 9 9 9C8.4477 9 8 9.4477 8 10C8 10.2652 8.1054 10.5196 8.2929 10.7071L10.5858 13L8.2929 15.2929C8.1054 15.4804 8 15.7348 8 16C8 16.5523 8.4477 17 9 17C9.2652 17 9.5196 16.8946 9.7071 16.7071L12 14.4142L14.2929 16.7071C14.4804 16.8946 14.7348 17 15 17C15.5523 17 16 16.5523 16 16C16 15.7348 15.8946 15.4804 15.7071 15.2929L13.4142 13Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
