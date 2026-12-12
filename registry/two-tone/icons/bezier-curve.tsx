import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BezierCurve({ size = 24, ...props }: IconProps) {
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
      <path d="M14.7071 9.2929L16 10.5858C16.781 11.3668 16.781 12.6332 16 13.4142L13.4142 16C12.6332 16.781 11.3668 16.781 10.5858 16L8 13.4142C7.219 12.6332 7.219 11.3668 8 10.5858L10.5858 8C11.3668 7.219 12.6332 7.219 13.4142 8L14.7071 9.2929Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 21L3 17C3 14.2386 5.2386 12 8 12L8.4142 12M15.5858 12L16 12C18.7614 12 21 9.7614 21 7L21 3M11.2929 8.7071C11.6834 8.3166 12.3166 8.3166 12.7071 8.7071L15.2929 11.2929C15.6834 11.6834 15.6834 12.3166 15.2929 12.7071L12.7071 15.2929C12.3166 15.6834 11.6834 15.6834 11.2929 15.2929L8.7071 12.7071C8.3166 12.3166 8.3166 11.6834 8.7071 11.2929L11.2929 8.7071Z"/>
    </svg>
  )
}
