import { cn } from "./cn";

const CUSTOM_PADDING_ALL_RE = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p(?:x)?-/;
const CUSTOM_PADDING_START_RE = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p[ls]-/;
const CUSTOM_PADDING_END_RE = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p[re]-/;

/**
 * Returns optical padding override classes when the consumer passes
 * horizontal Tailwind padding utilities (`p-*`, `px-*`, `pl-*`, `ps-*`, `pr-*`, `pe-*`).
 */
export function getCustomPaddingClasses(
    className: string | undefined,
    prefix: "aure-button" | "aure-badge"
): string | undefined {
    if (!className) return undefined;
    const hasAll = CUSTOM_PADDING_ALL_RE.test(className);
    const hasStart = hasAll || CUSTOM_PADDING_START_RE.test(className);
    const hasEnd = hasAll || CUSTOM_PADDING_END_RE.test(className);
    if (!hasStart && !hasEnd) return undefined;
    return cn(
        hasStart && `${prefix}--custom-padding-start`,
        hasEnd && `${prefix}--custom-padding-end`
    );
}
