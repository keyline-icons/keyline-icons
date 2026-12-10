import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AppWindowShield({ size = 24, ...props }: IconProps) {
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
      <path d="M21 2C21.5523 2 22 2.4477 22 3L22 10.8721C21.7941 10.7993 21.5784 10.7455 21.3535 10.7188L20.8369 10.6572C20.5752 10.6261 20.3438 10.5149 20.1699 10.3887L20.0156 10.2598C19.2572 9.52401 18.3076 9.25 17.5 9.25C16.6924 9.25 15.7428 9.52401 14.9844 10.2598C14.8065 10.4321 14.5131 10.6158 14.1641 10.6572L13.6465 10.7188C12.1372 10.898 11.0002 12.1774 11 13.6973L11 18.2773C11 18.9412 11.22 19.587 11.626 20.1123L12.2334 20.8975C12.51 21.2551 12.8469 21.6325 13.2461 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L21 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 7C8 7.5523 7.552 8 7 8C6.448 8 6 7.5523 6 7C6 6.4477 6.448 6 7 6C7.552 6 8 6.4477 8 7ZM12 7C12 7.5523 11.552 8 11 8C10.448 8 10 7.5523 10 7C10 6.4477 10.448 6 11 6C11.552 6 12 6.4477 12 7ZM16 7C16 7.5523 15.552 8 15 8C14.448 8 14 7.5523 14 7C14 6.4477 14.448 6 15 6C15.552 6 16 6.4477 16 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M21 13.6976L21 18.2779L20.3928 19.0631C19.8667 19.7434 19.0327 20.5058 17.863 20.9355C17.6288 21.0215 17.3712 21.0215 17.137 20.9355C15.9673 20.5058 15.1333 19.7434 14.6073 19.0631L14 18.2778L14 13.6976L14.5173 13.6362C15.6758 13.4988 16.5504 12.9203 17.0731 12.4132C17.2974 12.1956 17.7026 12.1956 17.9269 12.4132C18.4496 12.9203 19.3242 13.4988 20.4827 13.6362Z"/>
    </svg>
  )
}
