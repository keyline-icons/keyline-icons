import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Cogs({ size = 24, ...props }: IconProps) {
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
      <path d="M20.5 8C20.5 10.4854 18.4853 12.5 16 12.5C13.5146 12.5 11.5 10.4854 11.5 8C11.5 5.5146 13.5146 3.5 16 3.5C18.4853 3.5 20.5 5.5146 20.5 8ZM12.818 11.182L11.4645 12.5355M11.5 8L9 8M12.818 4.818L11.4645 3.4645M16 3.5L16 1M19.182 4.818L20.5355 3.4645M20.5 8L23 8M19.182 11.182L20.5355 12.5355M16 12.5L16 15M9.3467 17.6533C9.3467 19.3102 8.0036 20.6533 6.3467 20.6533C4.6898 20.6533 3.3467 19.3102 3.3467 17.6533C3.3467 15.9964 4.6898 14.6533 6.3467 14.6533C8.0036 14.6533 9.3467 15.9964 9.3467 17.6533ZM9.2444 16.8769L11.4345 16.29M8.468 19.7747L9.8215 21.1282M5.5702 20.5511L4.9834 22.7412M3.4489 18.4298L1.2588 19.0166M4.2253 15.532L2.8718 14.1785M7.1231 14.7556L7.71 12.5655"/>
      <path d="M17.5 8C17.5 8.8285 16.8284 9.5 16 9.5C15.1715 9.5 14.5 8.8285 14.5 8C14.5 7.1716 15.1715 6.5 16 6.5C16.8284 6.5 17.5 7.1716 17.5 8Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
