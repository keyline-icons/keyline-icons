import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SdCard({ size = 24, ...props }: IconProps) {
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
      <path d="M2 7.8284C2 7.0328 2.3161 6.2697 2.8787 5.7071L6.7071 1.8787C7.2697 1.3161 8.0328 1 8.8284 1L19 1C20.6569 1 22 2.3431 22 4L22 20C22 21.6569 20.6569 23 19 23L5 23C3.3431 23 2 21.6569 2 20L2 7.8284Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M9 6C8.4477 6 8 6.4477 8 7L8 11C8 11.5523 8.4477 12 9 12C9.5523 12 10 11.5523 10 11L10 7C10 6.4477 9.5523 6 9 6ZM13 6C12.4477 6 12 6.4477 12 7L12 11C12 11.5523 12.4477 12 13 12C13.5523 12 14 11.5523 14 11L14 7C14 6.4477 13.5523 6 13 6ZM17 6C16.4477 6 16 6.4477 16 7L16 11C16 11.5523 16.4477 12 17 12C17.5523 12 18 11.5523 18 11L18 7C18 6.4477 17.5523 6 17 6Z" fill="currentColor"/>
    </svg>
  )
}
