import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseAlert({ size = 24, ...props }: IconProps) {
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
      <path d="M12.9998 2.9963C13.552 2.9964 13.9998 3.4441 13.9998 3.9963L13.9998 8.0002C13.9999 9.657 15.343 11.0002 16.9998 11.0002L20.9998 11.0002C21.552 11.0002 21.9997 11.448 21.9998 12.0002L21.9998 20.0002C21.9996 21.6569 20.6566 23.0002 18.9998 23.0002L6.9998 23.0002C5.3431 23.0002 4.0001 21.6569 3.9998 20.0002L3.9998 12.3108L3.6463 12.6106C3.225 12.9675 2.5941 12.9147 2.2371 12.4934C1.8802 12.072 1.932 11.4412 2.3534 11.0842L11.0604 3.7072C11.6197 3.2334 12.3109 2.9963 12.9998 2.9963Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 11.8473L11.7072 4.4703C12.0802 4.1543 12.5401 3.9963 13 3.9963M5 10.1528L5 20C5 21.1046 5.8954 22 7 22L19 22C20.1046 22 21 21.1046 21 20L21 12M10 22L10 19C10 17.3431 11.3431 16 13 16C14.6569 16 16 17.3431 16 19L16 22M19 2L19 4"/>
      <path d="M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
