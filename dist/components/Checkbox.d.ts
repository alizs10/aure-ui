export type CheckboxSize = "sm" | "md" | "lg";
export interface CheckboxProps {
    checked: boolean;
    onChange: () => void;
    className?: string;
    size?: CheckboxSize;
    disabled?: boolean;
    "aria-label"?: string;
}
export declare function Checkbox({ checked, onChange, className, size, disabled, "aria-label": ariaLabel, }: CheckboxProps): import("react").JSX.Element;
export default Checkbox;
//# sourceMappingURL=Checkbox.d.ts.map