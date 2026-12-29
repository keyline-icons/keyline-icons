import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Monitor2Code({ size = 24, ...props }: IconProps) {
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
      <path d="M5 2L19 2C21.2092 2 23 3.7908 23 6L23 14C23 16.2092 21.2092 18 19 18L5 18C2.7908 18 1 16.2092 1 14L1 6C1 3.7908 2.7908 2 5 2ZM10.7071 8.2071C11.0976 7.8166 11.0976 7.1834 10.7071 6.7929C10.3166 6.4024 9.6834 6.4024 9.2929 6.7929L6.7929 9.2929C6.4024 9.6834 6.4024 10.3166 6.7929 10.7071L9.2929 13.2071C9.6834 13.5976 10.3166 13.5976 10.7071 13.2071C11.0976 12.8166 11.0976 12.1834 10.7071 11.7929L8.9142 10ZM14.7071 6.7929C14.3166 6.4024 13.6834 6.4024 13.2929 6.7929C12.9024 7.1834 12.9024 7.8166 13.2929 8.2071L15.0858 10L13.2929 11.7929C12.9024 12.1834 12.9024 12.8166 13.2929 13.2071C13.6834 13.5976 14.3166 13.5976 14.7071 13.2071L17.2071 10.7071C17.5976 10.3166 17.5976 9.6834 17.2071 9.2929Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M12 17L12 21M8 21L16 21"/>
    </svg>
  )
}
