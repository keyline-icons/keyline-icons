import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareSigma({ size = 24, ...props }: IconProps) {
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
      <path d="M18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 6C2 3.7909 3.7909 2 6 2L18 2ZM9.22949 6C7.93304 6.00008 7.20667 7.49339 8.00586 8.51367L10.7305 11.9922L8.00586 15.4707C7.20667 16.491 7.93304 17.9843 9.22949 17.9844L15.3301 17.9844C15.8822 17.9842 16.3301 17.5366 16.3301 16.9844C16.33 16.4323 15.8822 15.9845 15.3301 15.9844L10.1445 15.9844L12.5215 12.9512C12.9624 12.3882 12.9624 11.5962 12.5215 11.0332L10.1445 8L15.3301 8C15.8822 7.99985 16.3301 7.55219 16.3301 7C16.3301 6.44781 15.8822 6.00015 15.3301 6L9.22949 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
