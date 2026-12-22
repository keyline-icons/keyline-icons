import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CupTogo({ size = 24, ...props }: IconProps) {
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
      <path d="M19.6385 7L18.3675 2.4608C18.127 1.6016 17.3337 1 16.4415 1L7.5585 1C6.6663 1 5.873 1.6016 5.6325 2.4608L4.3615 7L3.6911 7L5.4774 20.3965C5.5762 21.1378 5.945 21.7932 6.4748 22.2571C7.0047 22.721 7.703 23 8.451 23L15.549 23C16.297 23 16.9953 22.721 17.5252 22.2571C18.055 21.7932 18.4238 21.1378 18.5226 20.3965L20.3089 7Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M19.3585 6L18.3675 2.4608C18.127 1.6016 17.3337 1 16.4415 1L7.5585 1C6.6663 1 5.873 1.6016 5.6325 2.4608L4.6415 6L4 6C3.4477 6 3 6.4477 3 7C3 7.5523 3.4477 8 4 8L20 8C20.5523 8 21 7.5523 21 7C21 6.4477 20.5523 6 20 6ZM4.0912 10L5.1578 18L18.8422 18L19.9088 10ZM10.7898 12L10.9676 16L8.9657 16L8.7879 12ZM15.2121 12L15.0343 16L13.0324 16L13.2102 12Z" fill="currentColor"/>
    </svg>
  )
}
