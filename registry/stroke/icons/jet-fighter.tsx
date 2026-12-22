import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function JetFighter({ size = 24, ...props }: IconProps) {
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
      <path d="M12.461 2.3064C13.135 3.9114 13.809 5.5164 14.483 7.1214C14.5602 7.3053 14.6 7.5027 14.6 7.7022L14.6 8.8688C14.6 9.201 14.7649 9.5114 15.0401 9.6974L22 14.4L22 16L15.6 16C15.0477 16 14.6 16.4477 14.6 17L14.6 18.314C14.6 18.4912 14.6938 18.6552 14.8465 18.745L17.7535 20.455C17.9062 20.5448 18 20.7088 18 20.886L18 21.5C18 21.7761 17.7761 22 17.5 22L12 22L6.5 22C6.2239 22 6 21.7761 6 21.5L6 20.886C6 20.7088 6.0938 20.5448 6.2465 20.455L9.1535 18.745C9.3062 18.6552 9.4 18.4912 9.4 18.314L9.4 17C9.4 16.4477 8.9523 16 8.4 16L2 16L2 14.4L8.9599 9.6974C9.2351 9.5114 9.4 9.201 9.4 8.8688L9.4 7.7022C9.4 7.5027 9.4398 7.3053 9.517 7.1214C10.191 5.5164 10.865 3.9114 11.539 2.3064C11.617 2.1208 11.7987 2 12 2C12.2013 2 12.383 2.1208 12.461 2.3064ZM22 11L22 18M2 11L2 18"/>
    </svg>
  )
}
