import { type ComponentType, type AnchorHTMLAttributes, type ReactNode } from "react";
export type UILinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    children?: ReactNode;
};
export type UILinkComponent = ComponentType<UILinkProps>;
export interface UIProviderValue {
    /**
     * Optional custom Link component (e.g. Next.js `next/link` or a React Router adapter).
     * When omitted, internal links fall back to a standard `<a>` element.
     */
    linkComponent?: UILinkComponent;
}
export interface UIProviderProps extends UIProviderValue {
    children: ReactNode;
}
/**
 * Optional root provider for configuring framework adapters (such as Next.js Link).
 */
export declare function UIProvider({ linkComponent, children }: UIProviderProps): import("react").JSX.Element;
export declare function useUIContext(): UIProviderValue;
//# sourceMappingURL=UIProvider.d.ts.map