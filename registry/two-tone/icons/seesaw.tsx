import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Seesaw({ size = 24, ...props }: IconProps) {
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
      <path d="M17.6679 16.3028L12.8779 7.5211C12.7027 7.1999 12.3659 7 12 7C11.6341 7 11.2973 7.1999 11.1221 7.5211L6.3321 16.3029C5.9104 17.0761 5.9274 18.0188 6.3771 18.7761C6.8267 19.5336 7.6459 20 8.5268 20L15.4732 20C16.3541 20 17.1733 19.5336 17.6228 18.7763C18.0726 18.0188 18.0896 17.0761 17.6679 16.3028Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 11L22 5M12 8L16.79 16.7817C17.0435 17.2465 17.0333 17.8105 16.763 18.2657C16.4928 18.7209 16.0026 19 15.4732 19L8.5268 19C7.9974 19 7.5072 18.7209 7.237 18.2657C6.9667 17.8105 6.9565 17.2465 7.21 16.7817L12 8"/>
    </svg>
  )
}
