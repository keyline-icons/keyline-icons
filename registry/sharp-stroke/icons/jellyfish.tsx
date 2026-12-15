import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Jellyfish({ size = 24, ...props }: IconProps) {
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
      <path d="M2.996 11.6077C3.097 6.4156 6.9816 2 12 2C17.0184 2 20.9029 6.4156 21.004 11.6077C20.2726 12.5695 19.134 13.2 18.0012 13.2C16.9495 13.2 15.8184 12.6472 15.0003 11.818C14.1825 12.6472 13.0517 13.2 12 13.2C10.9482 13.2 9.8176 12.6472 8.9997 11.818C8.1815 12.6472 7.0505 13.2 5.9987 13.2C4.8659 13.2 3.7273 12.5695 2.996 11.6077ZM5.9987 13.2C6.7027 14.1897 7.0548 15.3867 6.9989 16.6C6.9408 17.8615 6.4458 19.0635 5.5986 20L5.3009 20.3291M12 13.2C12.95 13.82 13.3 15.2 12.79 16.4C12.36 17.41 11.4 17.98 10.9998 19C10.5346 20.1094 10.9622 21.3917 12 22L12.2338 22.137M18.0012 13.2C17.2972 14.1897 16.9451 15.3867 17.001 16.6C17.0591 17.8615 17.5542 19.0635 18.4013 20L18.6991 20.3292"/>
    </svg>
  )
}
