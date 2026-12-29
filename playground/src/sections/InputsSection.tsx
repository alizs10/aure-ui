import { useState } from "react";
import { Mail, Search, SlidersHorizontal } from "lucide-react";
import {
    Button,
    Dropdown,
    FileUpload,
    FormField,
    LabelInput,
    PasswordInput,
    Popup,
    TextArea,
    TextInput,
    Typography,
} from "../../../src";
import { SectionCard } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function InputsSection({ t }: { t: PlaygroundTranslations }) {
    const [textVal, setTextVal] = useState("");
    const [passwordVal, setPasswordVal] = useState("aure-secret");
    const [areaVal, setAreaVal] = useState("");
    const [singleFiles, setSingleFiles] = useState<File[]>([]);
    const [multiFiles, setMultiFiles] = useState<File[]>([]);
    const [hasCurrentPreview, setHasCurrentPreview] = useState(true);
    const [labelVal, setLabelVal] = useState("Design");
    const [dropdownVal, setDropdownVal] = useState("react");

    return (
        <SectionCard
            id="inputs"
            title={t.inputs.title}
            description={t.inputs.description}
            importPath="@aure/ui/text-input"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                    <Typography as="label" variant="xs" weight="medium">
                        {t.inputs.textInput}
                    </Typography>
                    <TextInput
                        leftIcon={<Search className="size-4" />}
                        placeholder={t.inputs.textPlaceholder}
                        value={textVal}
                        onChange={(e) => setTextVal(e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <Typography as="label" variant="xs" weight="medium">
                        {t.inputs.textInputError}
                    </Typography>
                    <TextInput
                        leftIcon={<Mail className="size-4" />}
                        placeholder={t.inputs.emailPlaceholder}
                        value="not-an-email"
                        onChange={() => {}}
                        error={t.inputs.emailError}
                    />
                </div>

                <div className="flex flex-col gap-1.5 md:col-span-2">
                    <Typography as="label" variant="xs" weight="medium">
                        {t.inputs.textInputCustomError}
                    </Typography>
                    <TextInput
                        placeholder={t.inputs.emailPlaceholder}
                        value="not-an-email"
                        onChange={() => {}}
                        error={t.inputs.customErrorMsg}
                        errorClassName="text-center text-warning"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <Typography as="label" variant="xs" weight="medium">
                        {t.inputs.labelInput}
                    </Typography>
                    <LabelInput
                        placeholder={t.inputs.labelPlaceholder}
                        value={labelVal}
                        onChange={setLabelVal}
                        options={[...t.inputs.labelOptions]}
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <Typography variant="xs" weight="medium">
                        {t.inputs.dropdownAndPopup}
                    </Typography>
                    <div className="flex flex-wrap items-center gap-2.5">
                        <Dropdown
                            value={dropdownVal}
                            onValueChange={setDropdownVal}
                            options={[
                                { label: "React 19", value: "react" },
                                { label: "Next.js App Router", value: "nextjs" },
                                { label: "Vite + TypeScript", value: "vite" },
                            ]}
                        />

                        <Dropdown
                            value={dropdownVal}
                            disabled
                            options={[
                                { label: "React 19", value: "react" },
                                { label: "Next.js App Router", value: "nextjs" },
                                { label: "Vite + TypeScript", value: "vite" },
                            ]}
                        />

                        <Popup
                            align="start"
                            trigger={(props) => (
                                <Button
                                    {...props}
                                    variant="primary"
                                    leftIcon={
                                        <SlidersHorizontal className="size-4" />
                                    }
                                >
                                    {t.inputs.openPopup}
                                </Button>
                            )}
                        >
                            <div className="p-4 w-56 flex flex-col gap-1.5">
                                <Typography variant="sm" weight="semibold">
                                    {t.inputs.popupTitle}
                                </Typography>
                                <Typography
                                    variant="xs"
                                    className="text-muted-foreground"
                                >
                                    {t.inputs.popupDesc}
                                </Typography>
                            </div>
                        </Popup>
                    </div>
                </div>

                {/* Balanced 2-column row: TextArea + PasswordInput/FormField */}
                <div className="flex flex-col gap-1.5">
                    <Typography as="label" variant="xs" weight="medium">
                        {t.inputs.textArea}
                    </Typography>
                    <TextArea
                        rows={3}
                        placeholder={t.inputs.areaPlaceholder}
                        value={areaVal}
                        onChange={(e) => setAreaVal(e.target.value)}
                    />
                </div>

                <FormField
                    label={t.inputs.passwordInput}
                    description={t.inputs.passwordDescription}
                    required
                    error={
                        passwordVal.length > 0 && passwordVal.length < 8
                            ? { message: t.inputs.passwordError }
                            : null
                    }
                >
                    <PasswordInput
                        placeholder={t.inputs.passwordPlaceholder}
                        value={passwordVal}
                        onChange={(e) => setPasswordVal(e.target.value)}
                    />
                </FormField>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label={t.inputs.fileUploadSingle}>
                    <FileUpload
                        accept="image/*,.pdf"
                        maxSize={5 * 1024 * 1024}
                        files={singleFiles}
                        onChange={setSingleFiles}
                        currentFile={
                            hasCurrentPreview
                                ? {
                                      src: "/favicon.svg",
                                      name: "aure-logo.svg",
                                      type: "image",
                                  }
                                : null
                        }
                        onRemoveCurrentFile={() => setHasCurrentPreview(false)}
                    />
                </FormField>

                <FormField label={t.inputs.fileUploadMultiple}>
                    <FileUpload
                        multiple
                        accept="image/*,video/*,.pdf"
                        maxSize={10 * 1024 * 1024}
                        files={multiFiles}
                        onChange={setMultiFiles}
                    />
                </FormField>
            </div>
        </SectionCard>
    );
}
