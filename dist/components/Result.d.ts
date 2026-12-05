import type { HTMLAttributes, ReactNode } from "react";
export type ResultVariant = "default" | "success" | "error" | "warning";
export interface ResultProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    /** Visual status variant for the icon container. */
    variant?: ResultVariant;
    /** Optional icon displayed at the top of the card. */
    icon?: ReactNode;
    /** Optional heading text or node. */
    title?: ReactNode;
    /** Optional supporting description text or node. */
    description?: ReactNode;
    /** When true, renders a Skeleton loading state inside the card. */
    loading?: boolean;
    /** Optional action buttons or extra content rendered below the description. */
    children?: ReactNode;
}
export declare function Result({ variant, icon, title, description, loading, children, className, ...props }: ResultProps): import("react").JSX.Element;
export default Result;
//# sourceMappingURL=Result.d.ts.map