import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SparkleOff({ size = 24, ...props }: IconProps) {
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
      <path d="M15.5925 15.5925C15.5445 15.6404 15.5063 15.6982 15.4809 15.7626L13.3954 21.0503C13.1694 21.6234 12.616 22 12 22C11.384 22 10.8306 21.6234 10.6046 21.0503L8.5191 15.7626C8.4683 15.6337 8.3663 15.5317 8.2374 15.4809L2.9497 13.3954C2.3766 13.1694 2 12.616 2 12C2 11.384 2.3766 10.8306 2.9497 10.6046L8.2374 8.5191C8.3019 8.4937 8.3596 8.4555 8.4075 8.4075L15.5925 15.5925ZM10.6046 2.9497C10.8306 2.3766 11.384 2 12 2C12.616 2 13.1694 2.3766 13.3954 2.9497L15.4809 8.2374C15.5317 8.3663 15.6337 8.4683 15.7626 8.5191L21.0503 10.6046C21.6234 10.8306 22 11.384 22 12C22 12.616 21.6234 13.1694 21.0503 13.3954L19.2134 14.1199C18.8429 14.266 18.421 14.1783 18.1393 13.8967L10.1033 5.8607C9.8217 5.579 9.734 5.1571 9.8801 4.7866L10.6046 2.9497Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M14.8854 14.8854C14.7415 15.0293 14.6269 15.2024 14.5506 15.3957L12.4651 20.6834C12.3898 20.8745 12.2053 21 12 21C11.7947 21 11.6102 20.8745 11.5349 20.6834L9.4494 15.3957C9.2969 15.0091 8.9909 14.7031 8.6043 14.5506L3.3166 12.4651C3.1255 12.3898 3 12.2053 3 12C3 11.7947 3.1255 11.6102 3.3166 11.5349L8.6043 9.4494C8.7976 9.3732 8.9707 9.2585 9.1146 9.1146M2 2L22 22"/>
    </svg>
  )
}
