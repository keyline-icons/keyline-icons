/**
 * The same card under the name X looks for. `generateImageMetadata` rather
 * than `alt`, because this card's id carries what it shows.
 *
 * Its text changed with the 3.9.0 link cards on purpose: Next addresses the
 * picture by this file's source, so an unchanged file would have kept X on
 * the old picture.
 */
export {
  default,
  generateImageMetadata,
  size,
  contentType,
} from "./opengraph-image"
