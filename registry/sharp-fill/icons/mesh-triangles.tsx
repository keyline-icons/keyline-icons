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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M6.8809 2.6159C7.0361 2.243 7.4003 2 7.8042 2L18.0721 2C18.4838 2 18.8535 2.2524 19.0034 2.6358L22.9293 12.6758C22.9747 12.7919 22.998 12.9154 22.998 13.04C22.998 13.3076 22.8908 13.5639 22.7003 13.7519L14.6341 21.7102C14.447 21.8948 14.1947 21.9983 13.9318 21.9983C13.8225 21.9983 13.7139 21.9804 13.6103 21.9452L1.6801 17.8948C1.2745 17.7571 1.0016 17.3763 1.0016 16.9479C1.0016 16.8161 1.0277 16.6855 1.0783 16.5638ZM10.6782 11.0814L3.3189 15.0913L4.2758 16.8476L11.2899 13.0258L12.7027 19.9727L14.6626 19.5741L13.2659 12.7067L20.4917 13.8198L20.7962 11.8431L13.7582 10.7591L18.1127 4.6635L16.4853 3.5009L12.1573 9.5595L9.3826 3.9383L7.5892 4.8236Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
