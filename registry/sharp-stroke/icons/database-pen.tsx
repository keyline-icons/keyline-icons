import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DatabasePen({ size = 24, ...props }: IconProps) {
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
      <path d="M19 4C19 5.1046 15.4184 6 11 6C6.5816 6 3 5.1046 3 4C3 2.8954 6.5816 2 11 2C15.4184 2 19 2.8954 19 4ZM3 4L3 20C3 20.8394 5.0681 21.5579 8 21.8546L8.8993 21.9456M19 10L19 9L19 4M3 12C3 12.8394 5.0681 13.5579 8 13.8546L8.8993 13.9456M20.4142 16.6329L16.1715 20.8755L12.2189 21.9998L13.3431 18.0471L17.5858 13.8044C17.9609 13.4294 18.4696 13.2186 19 13.2186C20.1046 13.2186 21 14.1141 21 15.2186C21 15.7491 20.7893 16.2578 20.4142 16.6329Z"/>
    </svg>
  )
}
