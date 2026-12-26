import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MeshTriangles({ size = 24, ...props }: IconProps) {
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
      <path d="M6.8809 2.6159C7.0361 2.243 7.4003 2 7.8042 2L18.0721 2C18.4838 2 18.8535 2.2524 19.0034 2.6358L22.9293 12.6758C22.9747 12.7919 22.998 12.9154 22.998 13.04C22.998 13.3076 22.8908 13.5639 22.7003 13.7519L14.6341 21.7102C14.447 21.8948 14.1947 21.9983 13.9318 21.9983C13.8225 21.9983 13.7139 21.9804 13.6103 21.9452L1.6801 17.8948C1.2745 17.7571 1.0016 17.3763 1.0016 16.9479C1.0016 16.8161 1.0277 16.6855 1.0783 16.5638Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7.8042 3L18.0721 3L21.998 13.04L13.9318 20.9983L2.0016 16.9479L7.8042 3ZM12 11.5L7.8042 3M12 11.5L18.0721 3M12 11.5L21.998 13.04M12 11.5L13.9318 20.9983M12 11.5L2.0016 16.9479"/>
    </svg>
  )
}
