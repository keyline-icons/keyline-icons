import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Terrain({ size = 24, ...props }: IconProps) {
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
      <path d="M6.6056 19.5388L2.1056 17.2888C1.428 16.95 1 16.2575 1 15.5L1 11.2C1 10.9887 1.0669 10.7828 1.1912 10.6119L6.8548 2.8237C7.2615 2.2642 7.8896 1.9903 8.5042 2.0001C9.1187 2.0099 9.7377 2.3036 10.1265 2.8757L12.496 6.3623L13.5823 5.1089C14.3111 4.2678 15.5866 4.1837 16.4197 4.9216L22.663 10.4514C22.8773 10.6412 23 10.9137 23 11.2L23 15.5C23 16.2575 22.572 16.95 21.8944 17.2888L12.8944 21.7888C12.3314 22.0704 11.6686 22.0704 11.1055 21.7888Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M1 11.818L1 11.2C1 10.9887 1.0669 10.7828 1.1912 10.6119L6.8548 2.8237C7.2615 2.2642 7.8896 1.9903 8.5042 2.0001C9.1187 2.0099 9.7377 2.3036 10.1265 2.8757L12.496 6.3623L13.5823 5.1089C14.3111 4.2678 15.5866 4.1837 16.4197 4.9216L22.663 10.4514C22.8773 10.6412 23 10.9137 23 11.2L23 11.818L12.4472 17.0944C12.3084 17.1639 12.1552 17.2 12 17.2C11.8448 17.2 11.6916 17.1639 11.5528 17.0944Z" fill="currentColor"/>
    </svg>
  )
}
