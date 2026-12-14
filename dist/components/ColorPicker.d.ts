import type { CSSProperties } from "react";
import type { UIStyle } from "../tokens";
export interface ColorOption<T extends string = string> {
    id: T;
    className?: string;
    style?: CSSProperties;
    foreground?: string;
    label?: string;
}
export interface ColorPickerProps<T extends string = string> {
    options: readonly ColorOption<T>[];
    selectedId: T;
    onSelect: (id: T) => void;
    surfaceStyle?: UIStyle;
    className?: string;
}
export declare function ColorPicker<T extends string = string>({ options, selectedId, onSelect, surfaceStyle, className, }: ColorPickerProps<T>): import("react").JSX.Element;
export default ColorPicker;
//# sourceMappingURL=ColorPicker.d.ts.map