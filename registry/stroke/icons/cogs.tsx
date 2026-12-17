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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.5 8C20.5 10.4854 18.4853 12.5 16 12.5C13.5146 12.5 11.5 10.4854 11.5 8C11.5 5.5146 13.5146 3.5 16 3.5C18.4853 3.5 20.5 5.5146 20.5 8ZM12.1109 11.8891L11.7574 12.2426M10.5 8L10 8M12.1109 4.1109L11.7574 3.7574M16 2.5L16 2M19.8891 4.1109L20.2426 3.7574M21.5 8L22 8M19.8891 11.8891L20.2426 12.2426M16 13.5L16 14M9.3467 17.6533C9.3467 19.3102 8.0036 20.6533 6.3467 20.6533C4.6898 20.6533 3.3467 19.3102 3.3467 17.6533C3.3467 15.9964 4.6898 14.6533 6.3467 14.6533C8.0036 14.6533 9.3467 15.9964 9.3467 17.6533ZM10.2104 16.6181L10.6933 16.4886M9.1751 20.4818L9.5286 20.8353M5.3114 21.517L5.182 22M2.483 18.6886L2 18.818M3.5182 14.8249L3.1647 14.4714M7.3819 13.7896L7.5114 13.3067"/>
      <path d="M17.5 8C17.5 8.8285 16.8284 9.5 16 9.5C15.1715 9.5 14.5 8.8285 14.5 8C14.5 7.1716 15.1715 6.5 16 6.5C16.8284 6.5 17.5 7.1716 17.5 8Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
