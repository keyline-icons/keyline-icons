import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VoicemailOff({ size = 24, ...props }: IconProps) {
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
      <path d="M10.8723 10.8723C10.9559 11.2347 11 11.6122 11 12C11 13.1256 10.628 14.1643 10.0004 15L16 15L16 17L6 17C3.2386 17 1 14.7614 1 12C1 9.2386 3.2386 7 6 7C6.3878 7 6.7653 7.0441 7.1277 7.1277ZM18 7C20.7614 7 23 9.2386 23 12C23 13.4897 22.3485 14.8272 21.3149 15.7432C20.9191 16.094 20.3185 16.0759 19.9446 15.7019L14.2981 10.0554C13.9241 9.6815 13.906 9.0809 14.2568 8.6851C15.1728 7.6515 16.5103 7 18 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
