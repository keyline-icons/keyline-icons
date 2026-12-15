import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Octopus({ size = 24, ...props }: IconProps) {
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
      <path d="M2.5866 13.4801L2.3021 14C1.415 15.6209 2.5879 17.6 4.4357 17.6C6.0345 17.6 7.032 15.9446 6.9571 14.2C6.8711 12.1959 5.5994 10.4092 5.5994 8.4C5.5994 4.8653 8.4652 2 12 2C15.5348 2 18.4006 4.8653 18.4006 8.4C18.4006 10.4092 17.1289 12.1959 17.0429 14.2C16.968 15.9446 17.9655 17.6 19.5643 17.6C21.4121 17.6 22.585 15.6209 21.6979 14L21.4134 13.4801M7.0024 22.0478L7.1511 22C8.4664 21.5777 9.4847 20.5276 9.8665 19.2C10.3198 17.6233 10.4339 15.6 12 15.6C13.5661 15.6 13.6802 17.6233 14.1335 19.2C14.5153 20.5276 15.5336 21.5777 16.8489 22L16.9976 22.0478"/>
      <path d="M10.8455 9.4C10.8455 9.9523 10.3978 10.4 9.8455 10.4C9.2932 10.4 8.8455 9.9523 8.8455 9.4C8.8455 8.8477 9.2932 8.4 9.8455 8.4C10.3978 8.4 10.8455 8.8477 10.8455 9.4ZM15.1545 9.4C15.1545 9.9523 14.7068 10.4 14.1545 10.4C13.6022 10.4 13.1545 9.9523 13.1545 9.4C13.1545 8.8477 13.6022 8.4 14.1545 8.4C14.7068 8.4 15.1545 8.8477 15.1545 9.4Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
