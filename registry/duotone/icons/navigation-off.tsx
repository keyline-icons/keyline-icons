import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function NavigationOff({ size = 24, ...props }: IconProps) {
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
      <path d="M19.5482 19.5482C19.2651 19.8329 18.8734 20.0107 18.4423 20.002L18.329 19.9951C18.2525 19.9878 18.1749 19.9747 18.0966 19.9551L17.9746 19.9199L11.9999 17.9278L6.0253 19.9199C5.9037 19.9604 5.7821 19.9854 5.664 19.9961C5.6247 19.9997 5.5856 20.0015 5.5468 20.002C5.4301 20.0035 5.3164 19.991 5.207 19.9668C5.1707 19.9588 5.1348 19.9501 5.0996 19.9395C5.0286 19.9181 4.9598 19.8915 4.8935 19.8604C4.3643 19.6117 3.9964 19.0659 3.997 18.4629C3.9971 18.3875 4.0026 18.3111 4.0146 18.2344C4.0206 18.196 4.0289 18.1577 4.038 18.1192C4.0654 18.0039 4.1067 17.8881 4.164 17.7735L8.7 8.7ZM10.4363 5.2269L10.6249 4.8496L10.6816 4.7471C10.7184 4.685 10.7586 4.6266 10.8017 4.5723C10.8451 4.5176 10.8914 4.4668 10.9404 4.4199C11.0378 4.3266 11.1454 4.2488 11.2597 4.1865C11.3167 4.1555 11.3756 4.1288 11.4355 4.1055C11.9167 3.9185 12.4789 3.9807 12.9062 4.292C13.0131 4.3699 13.1116 4.4632 13.1982 4.5723C13.2413 4.6266 13.2815 4.685 13.3183 4.7471L13.3749 4.8496L17.6563 13.4137L10.6237 6.3811C10.4362 6.1936 10.3308 5.9392 10.3308 5.674C10.3308 5.5188 10.3669 5.3657 10.4363 5.2269Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
