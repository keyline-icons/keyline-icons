import { iconSvgParams, iconSvgResponse } from "@/lib/icon-svg"

/**
 * The sharp twin as a file, `/svg/sharp/<style>/<name>.svg`. Why the files
 * exist, and why sharp came later: `lib/icon-svg.ts`.
 */
export const dynamicParams = false

export const generateStaticParams = () => iconSvgParams("sharp")

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ style: string; file: string }> }
) {
  const { style, file } = await params
  return iconSvgResponse(style, file, "sharp")
}
