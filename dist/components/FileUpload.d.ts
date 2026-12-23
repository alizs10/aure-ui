import { type HTMLAttributes, type ReactNode } from "react";
import type { UIStyle } from "../tokens";
export type FilePreviewKind = "image" | "video" | "pdf" | "file";
export interface ExistingFile {
    src: string;
    name?: string;
    type?: FilePreviewKind;
    size?: number;
}
export interface FileUploadProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
    files?: File[];
    onChange?: (files: File[]) => void;
    multiple?: boolean;
    accept?: string;
    maxSize?: number;
    currentFile?: string | ExistingFile | null;
    currentFileLabel?: string;
    onRemoveCurrentFile?: () => void;
    enablePreviewModal?: boolean;
    loading?: boolean;
    disabled?: boolean;
    placeholder?: string;
    dropzoneClassName?: string;
    topRightAction?: ReactNode;
    surfaceStyle?: UIStyle;
}
export declare function FileUpload({ files, onChange, multiple, accept, maxSize, currentFile, currentFileLabel, onRemoveCurrentFile, enablePreviewModal, loading, disabled, placeholder, dropzoneClassName, topRightAction, surfaceStyle, className, ...props }: FileUploadProps): import("react").JSX.Element;
export default FileUpload;
//# sourceMappingURL=FileUpload.d.ts.map