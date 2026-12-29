import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DatabaseLock({ size = 24, ...props }: IconProps) {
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
      <path d="M11 1C12.4398 1 13.8771 1.0957 15.1426 1.2783C16.408 1.461 17.4923 1.7214 18.3252 2.082C18.7185 2.2513 19.099 2.464 19.3965 2.7373C19.693 3.0098 20 3.4334 20 4L20 9C20 9.5523 19.5523 10 19 10L11 10L11 21.9843C11 22.5366 10.5523 22.9843 10 22.9843C9.6466 22.9745 9.2907 22.9577 8.9346 22.9336C8.2119 22.8869 7.5117 22.8161 6.8574 22.7217C5.592 22.539 4.5077 22.2786 3.6748 21.918C3.2815 21.7487 2.901 21.536 2.6035 21.2627C2.307 20.9902 2 20.5666 2 20L2 4C2 3.4334 2.307 3.0098 2.6035 2.7373C2.901 2.464 3.281 2.2517 3.6738 2.082C4.5072 1.7217 5.5918 1.461 6.8574 1.2783C8.1229 1.0957 9.5602 1 11 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 4C19 5.1046 15.4184 6 11 6C6.5816 6 3 5.1046 3 4C3 2.8954 6.5816 2 11 2C15.4184 2 19 2.8954 19 4ZM3 4L3 20C3 21.1046 6.5817 22 11 22M19 10L19 4M3 12C3 13.1046 6.5817 14 11 14M14 17L21 17L21 22L14 22ZM15.5 17L15.5 15C15.5 13.8954 16.3954 13 17.5 13C18.6046 13 19.5 13.8954 19.5 15L19.5 17"/>
    </svg>
  )
}
