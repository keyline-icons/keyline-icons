import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Boxes({ size = 24, ...props }: IconProps) {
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
      <path d="M11.5528 3.1056C11.8343 2.9648 12.1657 2.9648 12.4472 3.1056L16.4472 5.1056C16.786 5.275 17 5.6213 17 6L17 10.132C17 10.5107 17.214 10.857 17.5528 11.0264L21.4472 12.9736C21.786 13.143 22 13.4893 22 13.868L22 18C22 18.3787 21.786 18.725 21.4472 18.8944L17.4472 20.8944C17.1657 21.0352 16.8343 21.0352 16.5528 20.8944L12.4472 18.8416C12.1657 18.7008 11.8343 18.7008 11.5528 18.8416L7.4472 20.8944C7.1657 21.0352 6.8343 21.0352 6.5528 20.8944L2.5528 18.8944C2.214 18.725 2 18.3787 2 18L2 13.868C2 13.4893 2.214 13.143 2.5528 12.9736L6.4472 11.0264C6.786 10.857 7 10.5107 7 10.132L7 6C7 5.6213 7.214 5.275 7.5528 5.1056ZM7.4 5.582L12 7.882L16.6 5.582M12 7.882L12 18.618M7 10.75L12 13.25L17 10.75M2.4 13.45L7 15.75L12 13.25L17 15.75L21.6 13.45M7 15.75L7 21M17 15.75L17 21"/>
    </svg>
  )
}
