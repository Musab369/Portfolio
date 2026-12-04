import Placeholder from "./Placeholder.jsx";
import { isPlaceholder } from "../content/siteContent.js";

const clean = (v) => v.replace(/^\[PLACEHOLDER:\s*|\]$/g, "");

// Real text when provided, otherwise a visibly marked placeholder.
export default function FieldText({ v, inline = false }) {
  return isPlaceholder(v) ? <Placeholder inline={inline}>{clean(v)}</Placeholder> : <>{v}</>;
}
