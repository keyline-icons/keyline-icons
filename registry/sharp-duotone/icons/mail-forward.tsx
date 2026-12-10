import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MailForward({ size = 24, ...props }: IconProps) {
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
      <path d="M12 20L2 20L2 4L22 4L22 10.7574M2 7L11.2929 11C11.7154 11.2817 12.2846 11.2817 12.7071 11L22 7" strokeOpacity="0.4"/>
      <path d="M18.7071 12.7071L22 16L18.7071 19.2929M22 16L15 16L15 21"/>
      <path d="M22 3C22.5523 3 23 3.4477 23 4L23 7C23 7.3995 22.7624 7.761 22.3955 7.9189L13.1611 11.8926C12.4492 12.3149 11.5497 12.3152 10.8379 11.8926L1.6045 7.9189C1.2376 7.761 1 7.3995 1 7L1 4C1 3.4477 1.4477 3 2 3L22 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
