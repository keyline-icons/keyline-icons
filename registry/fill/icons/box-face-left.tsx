import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxFaceLeft({ size = 24, ...props }: IconProps) {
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
      <path d="M11 17.7073L11 22.5C11 22.7761 10.7761 23 10.5 23C10.4146 23 10.3307 22.9781 10.2561 22.9365L2.5368 18.6236C1.5879 18.0935 1 17.0916 1 16.0046L1 8.2775C1 8.0014 1.2239 7.7775 1.5 7.7775C1.5797 7.7775 1.6582 7.7965 1.729 7.833L10.729 12.4701C10.8954 12.5558 11 12.7273 11 12.9145ZM13 16.9451L13 11.3903L2.8704 6.1713C2.704 6.0855 2.5994 5.914 2.5994 5.7268C2.5994 5.5387 2.705 5.3666 2.8726 5.2812L10.6387 1.3266C11.0604 1.1119 11.5268 1 12 1C12.4732 1 12.9396 1.1119 13.3613 1.3266L21.3613 5.4003C22.3668 5.9123 23 6.9453 23 8.0737L23 16.0046C23 17.0916 22.4121 18.0935 21.4632 18.6236L13.7439 22.9365C13.6693 22.9781 13.5854 23 13.5 23C13.2239 23 13 22.7761 13 22.5Z" fill="currentColor"/>
    </svg>
  )
}
