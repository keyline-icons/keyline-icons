import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilePen({ size = 24, ...props }: IconProps) {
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
      <path d="M13.757 15.219L15.879 13.097C16.441 12.535 17.204 12.219 18 12.219C19.657 12.219 21 13.562 21 15.219C21 16.014 20.684 16.777 20.121 17.34L15.879 21.583C15.758 21.703 15.609 21.791 15.445 21.837L11.492 22.962C11.403 22.987 11.311 23 11.219 23C10.667 23 10.219 22.552 10.219 22C10.219 21.907 10.232 21.815 10.257 21.726L11.381 17.773C11.428 17.61 11.515 17.46 11.636 17.34L13.757 15.219Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M20 8L14 2L4 2L4 22L8.2 22M14 2L14 8L20 8M19.4142 16.6329L15.1715 20.8755L11.2189 21.9998L12.3431 18.0471L16.5858 13.8044C16.9609 13.4294 17.4696 13.2186 18 13.2186C19.1046 13.2186 20 14.1141 20 15.2186C20 15.7491 19.7893 16.2578 19.4142 16.6329Z"/>
    </svg>
  )
}
