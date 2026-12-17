import { iconSvgParams, iconSvgResponse } from "@/lib/icon-svg"

/**
 * The rounded drawing as a file, `/svg/<style>/<name>.svg`. Why the files
 * exist, and the sharp twin beside it under `app/svg/sharp/`: `lib/icon-svg.ts`.
 */
export const dynamicParams = false

export const generateStaticParams = () => iconSvgParams("regular")

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ style: string; file: string }> }
) {
  const { style, file } = await params
  return iconSvgResponse(style, file, "regular")
}
