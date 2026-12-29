import { useState } from "react";
import {
    Checkbox,
    ColorPicker,
    Slider,
    Toggle,
    Typography,
    accentOptions,
    type Accent,
    type ColorOption,
    type UIStyle,
} from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function ControlsSection({
    t,
    accent,
    setAccent,
    uiStyle,
    dark,
}: {
    t: PlaygroundTranslations;
    accent: Accent;
    setAccent: (accent: Accent) => void;
    uiStyle: UIStyle;
    dark: boolean;
}) {
    const [checkedSm, setCheckedSm] = useState(false);
    const [checkedMd, setCheckedMd] = useState(true);
    const [checkedLg, setCheckedLg] = useState(true);
    const [toggled, setToggled] = useState(true);
    const [sliderVal, setSliderVal] = useState(60);

    const themeKey = dark ? "dark" : "light";
    const colorOptions: ColorOption<Accent>[] = accentOptions.map((opt) => ({
        id: opt.id,
        label: opt.label,
        style: { backgroundColor: opt[uiStyle][themeKey] },
        foreground: opt[uiStyle].foreground[themeKey],
    }));

    return (
        <SectionCard
            id="controls"
            title={t.controls.title}
            description={t.controls.description}
            importPath="@aure/ui/toggle"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SubGroup label={t.controls.toggle}>
                    <div className="flex flex-wrap items-center gap-5">
                        <Toggle
                            size="sm"
                            checked={toggled}
                            onCheckedChange={setToggled}
                            rightLabel={<Typography variant="xs">SM</Typography>}
                        />
                        <Toggle
                            size="md"
                            checked={toggled}
                            onCheckedChange={setToggled}
                            rightLabel={<Typography variant="xs">MD</Typography>}
                        />
                        <Toggle
                            size="lg"
                            checked={toggled}
                            onCheckedChange={setToggled}
                            rightLabel={<Typography variant="xs">LG</Typography>}
                        />
                        <Toggle
                            size="md"
                            disabled
                            defaultChecked
                            rightLabel={
                                <Typography
                                    variant="xs"
                                    className="text-muted-foreground"
                                >
                                    {t.controls.disabled}
                                </Typography>
                            }
                        />
                    </div>
                </SubGroup>

                <SubGroup label={t.controls.checkbox}>
                    <div className="flex items-center gap-3.5">
                        <Checkbox
                            size="sm"
                            checked={checkedSm}
                            onChange={() => setCheckedSm((v) => !v)}
                            aria-label="Small checkbox"
                        />
                        <Checkbox
                            size="md"
                            checked={checkedMd}
                            onChange={() => setCheckedMd((v) => !v)}
                            aria-label="Medium checkbox"
                        />
                        <Checkbox
                            size="lg"
                            checked={checkedLg}
                            onChange={() => setCheckedLg((v) => !v)}
                            aria-label="Large checkbox"
                        />
                    </div>
                </SubGroup>

                <SubGroup label={t.controls.slider} hint={`${sliderVal}%`}>
                    <Slider
                        value={sliderVal}
                        onChange={setSliderVal}
                        min={0}
                        max={100}
                        step={10}
                        aria-label="Demo slider"
                    />
                </SubGroup>

                <SubGroup label={t.controls.colorPicker}>
                    <ColorPicker
                        options={colorOptions}
                        selectedId={accent}
                        onSelect={setAccent}
                    />
                </SubGroup>
            </div>
        </SectionCard>
    );
}
