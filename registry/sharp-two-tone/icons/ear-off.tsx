import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function EarOff({ size = 24, ...props }: IconProps) {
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
      <path d="M5 10L5 9C5 5.134 8.134 2 12 2C13.7381 2 15.3283 2.6335 16.5522 3.6822M18.2181 5.7819C18.7177 6.7454 19 7.8397 19 9C19 13.4936 15.4839 12.0806 14 19.5C13.5 22 11.821 22 11 22C10.0842 22 9.2643 21.5897 8.714 20.9429" strokeOpacity="0.4"/>
      <path d="M13.1352 6.772C12.7946 6.5981 12.4087 6.5 12 6.5C10.6193 6.5 9.5 7.6193 9.5 9L9.5 9.8431M22.2929 1.7071L1.7071 22.2929"/>
    </svg>
  )
}
