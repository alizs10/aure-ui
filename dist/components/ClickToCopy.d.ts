import type { UIStyle } from "../tokens";
export interface ClickToCopyProps {
    text: string;
    label?: string;
    className?: string;
    successMessage?: string;
    errorMessage?: string;
    showToast?: boolean;
    surfaceStyle?: UIStyle;
    onCopy?: () => void;
}
export declare function ClickToCopy({ text, label, className, successMessage, errorMessage, showToast, surfaceStyle, onCopy, }: ClickToCopyProps): import("react").JSX.Element;
export default ClickToCopy;
//# sourceMappingURL=ClickToCopy.d.ts.map