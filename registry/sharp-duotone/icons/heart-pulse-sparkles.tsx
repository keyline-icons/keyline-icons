import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HeartPulseSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M1.3313 10C1.1172 9.285 1 8.5371 1 7.75C1 4.1476 4.2844 1 8 1C9.4261 1 10.8308 1.479 12 2.2568C13.1692 1.479 14.5739 1 16 1C19.7156 1 23 4.1476 23 7.75C23 8.5371 22.8828 9.285 22.6687 10L14 10L13 13L10 7L9 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12.3505 20.2994L12 20C8.1567 16.7175 3.6923 13.8205 2.3805 10L9 10L10 7L13 13L14 10L21.6195 10C21.381 10.6946 21.0383 11.3586 20.6141 12L20.3176 12.4484"/>
      <path d="M19.5492 15.3739L20.4196 17.5804L22.6261 18.4508C22.8518 18.5397 23 18.7576 23 19C23 19.2424 22.8518 19.4603 22.6261 19.5492L20.4196 20.4196L19.5492 22.6261C19.4603 22.8518 19.2424 23 19 23C18.7576 23 18.5397 22.8518 18.4508 22.6261L17.5804 20.4196L15.3739 19.5492C15.1482 19.4603 15 19.2424 15 19C15 18.7576 15.1482 18.5397 15.3739 18.4508L17.5804 17.5804L18.4508 15.3739C18.5397 15.1482 18.7576 15 19 15C19.2424 15 19.4603 15.1482 19.5492 15.3739Z" fill="currentColor" stroke="none"/>
      <path d="M4.8433 18.2337L5.3873 19.6127L6.7663 20.1567C6.9074 20.2123 7 20.3485 7 20.5C7 20.6515 6.9074 20.7877 6.7663 20.8433L5.3873 21.3873L4.8433 22.7663C4.7877 22.9074 4.6515 23 4.5 23C4.3485 23 4.2123 22.9074 4.1567 22.7663L3.6127 21.3873L2.2337 20.8433C2.0926 20.7877 2 20.6515 2 20.5C2 20.3485 2.0926 20.2123 2.2337 20.1567L3.6127 19.6127L4.1567 18.2337C4.2123 18.0926 4.3485 18 4.5 18C4.6515 18 4.7877 18.0926 4.8433 18.2337Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
