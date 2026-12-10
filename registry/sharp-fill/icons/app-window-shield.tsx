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
      <path d="M12 21H3V3H21V10"/>
      <path d="M8 7C8 7.5523 7.552 8 7 8C6.448 8 6 7.5523 6 7C6 6.4477 6.448 6 7 6C7.552 6 8 6.4477 8 7ZM12 7C12 7.5523 11.552 8 11 8C10.448 8 10 7.5523 10 7C10 6.4477 10.448 6 11 6C11.552 6 12 6.4477 12 7ZM16 7C16 7.5523 15.552 8 15 8C14.448 8 14 7.5523 14 7C14 6.4477 14.448 6 15 6C15.552 6 16 6.4477 16 7ZM17.5 11.25C17.8741 11.25 18.2956 11.3776 18.623 11.6953C19.031 12.0909 19.7115 12.5381 20.6006 12.6436L21.1182 12.7041C21.6211 12.7639 21.9998 13.1908 22 13.6973L22 18.2783C21.9999 18.4995 21.9263 18.7146 21.791 18.8896L21.1846 19.6748C20.5723 20.4666 19.594 21.3649 18.208 21.874C17.7513 22.0419 17.2487 22.0419 16.792 21.874C15.406 21.3649 14.4277 20.4666 13.8154 19.6748L13.209 18.8896C13.0736 18.7145 13 18.4987 13 18.2773L13 13.6973C13.0002 13.1908 13.3789 12.7639 13.8818 12.7041L14.3994 12.6436C15.2885 12.5381 15.969 12.0909 16.377 11.6953C16.7044 11.3776 17.1259 11.25 17.5 11.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
