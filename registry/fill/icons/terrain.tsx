import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Terrain({ size = 24, ...props }: IconProps) {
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
      <path d="M22 11.2L12 16.2L2 11.2L2 15.5C2 15.8787 2.214 16.225 2.5528 16.3944L11.5528 20.8944C11.8343 21.0352 12.1657 21.0352 12.4472 20.8944L21.4472 16.3944C21.786 16.225 22 15.8787 22 15.5Z" fill="currentColor" stroke="none"/>
      <path d="M2 11.2L7.6636 3.4118C8.0708 2.8517 8.9102 2.8651 9.2994 3.4378L11.669 6.9244C12.0381 7.4675 12.8217 7.5135 13.2517 7.0172L14.338 5.7639C14.7024 5.3433 15.3401 5.3012 15.7567 5.6702L22 11.2M2 11.2L12 16.2L22 11.2M2 11.2L2 15.5C2 15.8787 2.214 16.225 2.5528 16.3944L11.5528 20.8944C11.8343 21.0352 12.1657 21.0352 12.4472 20.8944L21.4472 16.3944C21.786 16.225 22 15.8787 22 15.5L22 11.2M12 16.2L12 20.9"/>
    </svg>
  )
}
