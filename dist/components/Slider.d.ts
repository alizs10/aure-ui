export interface SliderProps {
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step: number;
    disabled?: boolean;
    className?: string;
    "aria-label"?: string;
}
export declare function Slider({ value, onChange, min, max, step, disabled, className, "aria-label": ariaLabel, }: SliderProps): import("react").JSX.Element;
export default Slider;
//# sourceMappingURL=Slider.d.ts.map