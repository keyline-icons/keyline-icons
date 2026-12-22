import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function JetFighter({ size = 24, ...props }: IconProps) {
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
      <path d="M15.405 6.7342C14.731 5.1292 14.057 3.5242 13.3829 1.919C13.15 1.3649 12.6014 1 12 1C11.3986 1 10.85 1.3649 10.617 1.9192C9.943 3.5242 9.269 5.1292 8.5949 6.7343C8.4664 7.0406 8.4 7.3697 8.4 7.7022L8.4 8.8688L1.4401 13.5714C1.1649 13.7574 1 14.0678 1 14.4L1 16C1 16.5523 1.4477 17 2 17L8.4 17L8.4 18.0281L5.7396 19.593C5.2825 19.8618 5 20.3559 5 20.886L5 21.5C5 21.9084 5.1691 22.2904 5.4394 22.5606C5.7096 22.8309 6.0916 23 6.5 23L17.5 23C17.9084 23 18.2904 22.8309 18.5606 22.5606C18.8309 22.2904 19 21.9084 19 21.5L19 20.886C19 20.3559 18.7175 19.8618 18.2605 19.5931L15.6 18.0281L15.6 17L22 17C22.5523 17 23 16.5523 23 16L23 14.4C23 14.0678 22.8351 13.7574 22.5599 13.5714L15.6 8.8688L15.6 7.7022C15.6 7.3697 15.5336 7.0406 15.405 6.7342Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M22 11L22 18M2 11L2 18"/>
    </svg>
  )
}
