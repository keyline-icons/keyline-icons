import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ListPen({ size = 24, ...props }: IconProps) {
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
      <path d="M2 4L22 4M2 11L14.2218 11M2 18L9.4919 18" strokeOpacity="0.4"/>
      <path d="M21.5607 13.5607L16.5355 18.5858L13 20L14.4142 16.4645L19.4393 11.4393C19.7207 11.158 20.1022 11 20.5 11C20.8978 11 21.2794 11.158 21.5607 11.4393C21.842 11.7206 22 12.1022 22 12.5C22 12.8978 21.842 13.2793 21.5607 13.5607Z"/>
    </svg>
  )
}
