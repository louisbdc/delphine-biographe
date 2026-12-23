import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

interface Heading {
  id: string;
  label: string;
}

type WithChildren = ReactElement<{ children?: ReactNode; id?: string }>;

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return isValidElement(node) ? textOf((node as WithChildren).props.children) : "";
}

function slugify(label: string): string {
  return label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Donne un id à chaque H2 placé au premier niveau d'un article, pour le sommaire. */
export function withHeadingIds(content: ReactNode): { content: ReactNode; headings: Heading[] } {
  const root = isValidElement(content) ? (content as WithChildren).props.children : content;
  const headings: Heading[] = [];
  const withIds = Children.map(root, (node) => {
    if (!isValidElement(node) || node.type !== "h2") return node;
    const label = textOf((node as WithChildren).props.children);
    const id = slugify(label);
    headings.push({ id, label });
    return cloneElement(node as WithChildren, { id });
  });
  return { content: withIds, headings };
}
