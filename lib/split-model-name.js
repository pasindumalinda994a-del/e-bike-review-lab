/**
 * Split a product name on hyphen-minus or en dash separators.
 * Content files may use either " - " or " – ".
 */
export function splitModelName(productName = "") {
  const name = String(productName);
  if (name.includes(" – ")) {
    return name.split(" – ");
  }
  if (name.includes(" - ")) {
    return name.split(" - ");
  }
  return [name, ""];
}

export function getModelName(productName = "") {
  return splitModelName(productName)[0]?.trim() || "";
}
