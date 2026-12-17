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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M19 4C19 5.1046 15.4184 6 11 6C6.5816 6 3 5.1046 3 4C3 2.8954 6.5816 2 11 2C15.4184 2 19 2.8954 19 4ZM3 4L3 20C3 20.8394 5.0681 21.5579 8 21.8546M19 9L19 4M3 12C3 12.8394 5.0681 13.5579 8 13.8546M20.4142 16.6329L16.255 20.792C16.2001 20.8469 16.1332 20.8883 16.0596 20.9128L12.8776 21.9735C12.4867 22.1038 12.1149 21.7319 12.2452 21.341L13.3058 18.159C13.3304 18.0854 13.3717 18.0185 13.4266 17.9636L17.5858 13.8044C17.9609 13.4294 18.4696 13.2186 19 13.2186C20.1046 13.2186 21 14.1141 21 15.2186C21 15.7491 20.7893 16.2578 20.4142 16.6329Z"/>
    </svg>
  )
}
