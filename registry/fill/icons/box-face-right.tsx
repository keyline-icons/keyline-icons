import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxFaceRight({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M13 17.7073L13 12.9145C13 12.7273 13.1046 12.5558 13.271 12.4701L22.271 7.833C22.3418 7.7965 22.4203 7.7775 22.5 7.7775C22.7761 7.7775 23 8.0014 23 8.2775L23 16.0046C23 17.0916 22.4121 18.0935 21.4632 18.6236L13.7439 22.9365C13.6693 22.9781 13.5854 23 13.5 23C13.2239 23 13 22.7761 13 22.5ZM11 16.9451L11 22.5C11 22.7761 10.7761 23 10.5 23C10.4146 23 10.3307 22.9781 10.2561 22.9365L2.5368 18.6236C1.5879 18.0935 1 17.0916 1 16.0046L1 8.0737C1 6.9453 1.6332 5.9123 2.6387 5.4003L10.6387 1.3266C11.0604 1.1119 11.5268 1 12 1C12.4732 1 12.9396 1.1119 13.3613 1.3266L21.1274 5.2812C21.295 5.3666 21.4006 5.5387 21.4006 5.7268C21.4006 5.914 21.296 6.0855 21.1296 6.1713L11 11.3903Z" fill="currentColor"/>
    </svg>
  )
}
