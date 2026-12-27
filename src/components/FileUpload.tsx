"use client";

import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type DragEvent,
    type HTMLAttributes,
    type KeyboardEvent,
    type ReactNode,
} from "react";
import {
    AlertCircleIcon,
    ExternalLinkIcon,
    FileIcon,
    FileTextIcon,
    Loader2Icon,
    Maximize2Icon,
    PlayIcon,
    PlusIcon,
    RefreshCwIcon,
    Trash2Icon,
    UploadCloudIcon,
    XIcon,
} from "lucide-react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { ModalHeader } from "./modal/ModalHeader";
import { ModalWrapper } from "./modal/ModalWrapper";
import { Typography } from "./Typography";

export type FilePreviewKind = "image" | "video" | "pdf" | "file";

export interface ExistingFile {
    src: string;
    name?: string;
    type?: FilePreviewKind;
    size?: number;
}

export interface FileUploadProps
    extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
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

interface PreviewItem {
    key: string;
    source: "current" | "new";
    fileIndex?: number;
    src: string;
    name: string;
    kind: FilePreviewKind;
    extension?: string;
    size?: number;
}

const IMAGE_EXTENSIONS = new Set([
    "jpg",
    "jpeg",
    "png",
    "gif",
    "webp",
    "svg",
    "avif",
    "bmp",
    "ico",
    "heic",
    "heif",
]);

const VIDEO_EXTENSIONS = new Set([
    "mp4",
    "webm",
    "mov",
    "ogg",
    "ogv",
    "m4v",
    "avi",
    "mkv",
]);

function formatBytes(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB", "TB"];
    const index = Math.min(
        Math.floor(Math.log(bytes) / Math.log(1024)),
        units.length - 1
    );
    const value = bytes / 1024 ** index;
    const formatted =
        index === 0 ? String(Math.round(value)) : Number(value.toFixed(1)).toString();
    return `${formatted} ${units[index]}`;
}

function extractMimeFromDataUri(src: string): string | undefined {
    const match = /^data:([^;,]+)/i.exec(src);
    return match?.[1]?.toLowerCase();
}

function extractFileNameFromSrc(src: string): string {
    if (!src) return "Uploaded file";
    if (src.startsWith("data:")) {
        const mime = extractMimeFromDataUri(src);
        if (mime === "application/pdf") return "Document.pdf";
        if (mime?.startsWith("image/")) {
            const sub = mime.split("/")[1]?.split("+")[0] ?? "image";
            return `Image.${sub}`;
        }
        if (mime?.startsWith("video/")) {
            const sub = mime.split("/")[1] ?? "video";
            return `Video.${sub}`;
        }
        return "Uploaded file";
    }

    const clean = src.split(/[?#]/)[0] ?? "";
    const lastSegment = clean.split("/").filter(Boolean).pop();
    if (!lastSegment) return "Uploaded file";

    try {
        return decodeURIComponent(lastSegment);
    } catch {
        return lastSegment;
    }
}

function extractExtension(
    name?: string,
    src?: string,
    mimeType?: string
): string | undefined {
    const candidate =
        name || (src && !src.startsWith("data:") ? src.split(/[?#]/)[0] : "");
    if (candidate) {
        const lastPart = candidate.split("/").pop() ?? candidate;
        const dotIndex = lastPart.lastIndexOf(".");
        if (dotIndex > 0 && dotIndex < lastPart.length - 1) {
            return lastPart.slice(dotIndex + 1).toUpperCase();
        }
    }

    const mime = (mimeType || (src ? extractMimeFromDataUri(src) : undefined))?.toLowerCase();
    if (!mime) return undefined;
    if (mime === "image/svg+xml") return "SVG";
    if (mime === "application/pdf") return "PDF";
    const sub = mime.split("/")[1];
    if (sub && sub !== "*") {
        return sub.split("+")[0].toUpperCase();
    }
    return undefined;
}

function parseAcceptTokens(accept?: string): string[] {
    if (!accept) return [];
    return accept
        .split(",")
        .map((token) => token.trim().toLowerCase())
        .filter(Boolean);
}

function inferKindFromAccept(accept?: string): FilePreviewKind | undefined {
    const tokens = parseAcceptTokens(accept);
    if (tokens.length === 0) return undefined;

    let hasImage = false;
    let hasVideo = false;
    let hasPdf = false;
    let hasOther = false;

    for (const token of tokens) {
        if (
            token.startsWith("image/") ||
            (token.startsWith(".") && IMAGE_EXTENSIONS.has(token.slice(1)))
        ) {
            hasImage = true;
        } else if (
            token.startsWith("video/") ||
            (token.startsWith(".") && VIDEO_EXTENSIONS.has(token.slice(1)))
        ) {
            hasVideo = true;
        } else if (token === "application/pdf" || token === ".pdf") {
            hasPdf = true;
        } else {
            hasOther = true;
        }
    }

    if (hasImage && !hasVideo && !hasPdf && !hasOther) return "image";
    if (hasVideo && !hasImage && !hasPdf && !hasOther) return "video";
    if (hasPdf && !hasImage && !hasVideo && !hasOther) return "pdf";
    return undefined;
}

function inferFilePreviewKind({
    explicitType,
    mimeType,
    name,
    src,
    accept,
}: {
    explicitType?: FilePreviewKind;
    mimeType?: string;
    name?: string;
    src?: string;
    accept?: string;
}): FilePreviewKind {
    if (explicitType) return explicitType;

    const resolvedMime = (
        mimeType || (src ? extractMimeFromDataUri(src) : undefined)
    )?.toLowerCase();

    if (resolvedMime) {
        if (resolvedMime.startsWith("image/")) return "image";
        if (resolvedMime.startsWith("video/")) return "video";
        if (resolvedMime === "application/pdf") return "pdf";
    }

    const ext = extractExtension(name, src)?.toLowerCase();
    if (ext) {
        if (IMAGE_EXTENSIONS.has(ext)) return "image";
        if (VIDEO_EXTENSIONS.has(ext)) return "video";
        if (ext === "pdf") return "pdf";
        return "file";
    }

    return inferKindFromAccept(accept) ?? "file";
}

function isFileAccepted(file: File, accept?: string): boolean {
    const tokens = parseAcceptTokens(accept);
    if (tokens.length === 0) return true;

    const fileType = file.type.toLowerCase();
    const fileName = file.name.toLowerCase();
    const fileExt = extractExtension(file.name)?.toLowerCase();

    return tokens.some((token) => {
        if (token === "*/*") return true;

        if (token.endsWith("/*")) {
            const group = token.slice(0, -1);
            if (fileType) return fileType.startsWith(group);
            if (group === "image/" && fileExt) return IMAGE_EXTENSIONS.has(fileExt);
            if (group === "video/" && fileExt) return VIDEO_EXTENSIONS.has(fileExt);
            return false;
        }

        if (token.startsWith(".")) {
            return fileName.endsWith(token);
        }

        if (fileType && fileType === token) return true;
        if (token === "image/svg+xml" && fileName.endsWith(".svg")) return true;
        if (token === "application/pdf" && fileName.endsWith(".pdf")) return true;
        return false;
    });
}

function getAcceptChips(accept?: string): string[] {
    const tokens = parseAcceptTokens(accept);
    if (tokens.length === 0) return [];

    const chips: string[] = [];
    const seen = new Set<string>();

    const push = (label: string) => {
        if (!seen.has(label)) {
            seen.add(label);
            chips.push(label);
        }
    };

    for (const token of tokens) {
        if (token === "*/*") {
            push("Any file");
        } else if (token === "image/*") {
            push("Images");
        } else if (token === "video/*") {
            push("Videos");
        } else if (token === "audio/*") {
            push("Audio");
        } else if (token === "image/svg+xml" || token === ".svg") {
            push("SVG");
        } else if (token === "application/pdf" || token === ".pdf") {
            push("PDF");
        } else if (token.startsWith(".")) {
            push(token.slice(1).toUpperCase());
        } else if (token.includes("/")) {
            const sub = token.split("/")[1]?.split("+")[0];
            if (sub) push(sub.toUpperCase());
        } else {
            push(token.toUpperCase());
        }
    }

    return chips;
}

function validateFiles(
    incoming: File[],
    accept?: string,
    maxSize?: number
): { valid: File[]; error: string | null } {
    const valid: File[] = [];
    const errors: string[] = [];

    for (const file of incoming) {
        if (!isFileAccepted(file, accept)) {
            errors.push(`"${file.name}" is not an accepted file type.`);
            continue;
        }
        if (typeof maxSize === "number" && maxSize >= 0 && file.size > maxSize) {
            errors.push(
                `"${file.name}" (${formatBytes(file.size)}) exceeds the ${formatBytes(maxSize)} limit.`
            );
            continue;
        }
        valid.push(file);
    }

    return {
        valid,
        error: errors.length > 0 ? errors[0] : null,
    };
}

export function FileUpload({
    files,
    onChange,
    multiple = false,
    accept,
    maxSize,
    currentFile,
    currentFileLabel,
    onRemoveCurrentFile,
    enablePreviewModal = true,
    loading = false,
    disabled = false,
    placeholder,
    dropzoneClassName,
    topRightAction,
    surfaceStyle,
    className,
    ...props
}: FileUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [internalFiles, setInternalFiles] = useState<File[]>([]);
    const [objectUrls, setObjectUrls] = useState<Map<File, string>>(
        () => new Map()
    );
    const [isDragging, setIsDragging] = useState(false);
    const [validationError, setValidationError] = useState<string | null>(null);
    const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});
    const [previewKey, setPreviewKey] = useState<string | null>(null);

    const selectedFiles = files ?? internalFiles;
    const isDisabled = Boolean(disabled || loading);

    useEffect(() => {
        if (selectedFiles.length === 0) {
            setObjectUrls((prev) => (prev.size === 0 ? prev : new Map()));
            return;
        }

        const nextMap = new Map<File, string>();
        for (const file of selectedFiles) {
            nextMap.set(file, URL.createObjectURL(file));
        }
        setObjectUrls(nextMap);

        return () => {
            for (const url of nextMap.values()) {
                URL.revokeObjectURL(url);
            }
        };
    }, [selectedFiles]);

    const normalizedCurrent = useMemo<PreviewItem | null>(() => {
        if (!currentFile) return null;

        if (typeof currentFile === "string") {
            const src = currentFile.trim();
            if (!src) return null;
            const name = currentFileLabel || extractFileNameFromSrc(src);
            return {
                key: `current:${src}`,
                source: "current",
                src,
                name,
                kind: inferFilePreviewKind({ name, src, accept }),
                extension: extractExtension(name, src),
            };
        }

        if (!currentFile.src) return null;
        const name =
            currentFile.name ||
            currentFileLabel ||
            extractFileNameFromSrc(currentFile.src);
        return {
            key: `current:${currentFile.src}`,
            source: "current",
            src: currentFile.src,
            name,
            kind: inferFilePreviewKind({
                explicitType: currentFile.type,
                name,
                src: currentFile.src,
                accept,
            }),
            extension: extractExtension(name, currentFile.src),
            size: currentFile.size,
        };
    }, [currentFile, currentFileLabel, accept]);

    const newItems = useMemo<PreviewItem[]>(() => {
        return selectedFiles.map((file, index) => {
            const src = objectUrls.get(file) ?? "";
            return {
                key: `new:${index}:${file.name}:${file.size}:${file.lastModified}`,
                source: "new",
                fileIndex: index,
                src,
                name: file.name,
                kind: inferFilePreviewKind({
                    mimeType: file.type,
                    name: file.name,
                    src,
                    accept,
                }),
                extension: extractExtension(file.name, undefined, file.type),
                size: file.size,
            };
        });
    }, [selectedFiles, objectUrls, accept]);

    const displayItems = useMemo<PreviewItem[]>(() => {
        if (!multiple) {
            if (newItems.length > 0) return [newItems[0]];
            return normalizedCurrent ? [normalizedCurrent] : [];
        }
        return [
            ...(normalizedCurrent ? [normalizedCurrent] : []),
            ...newItems,
        ];
    }, [multiple, newItems, normalizedCurrent]);

    const hasItems = displayItems.length > 0;
    const acceptChips = useMemo(() => getAcceptChips(accept), [accept]);
    const previewItem = useMemo(
        () => displayItems.find((item) => item.key === previewKey) ?? null,
        [displayItems, previewKey]
    );

    const updateSelectedFiles = (nextFiles: File[]) => {
        if (files === undefined) {
            setInternalFiles(nextFiles);
        }
        onChange?.(nextFiles);
    };

    const handleIncomingFiles = (incoming: File[]) => {
        if (isDisabled || incoming.length === 0) return;

        const candidates = multiple ? incoming : [incoming[0]];
        const { valid, error } = validateFiles(candidates, accept, maxSize);
        setValidationError(error);

        if (valid.length === 0) return;

        if (multiple) {
            updateSelectedFiles([...selectedFiles, ...valid]);
        } else {
            updateSelectedFiles([valid[0]]);
        }
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const fileList = Array.from(e.target.files ?? []);
        e.target.value = "";
        handleIncomingFiles(fileList);
    };

    const openFilePicker = () => {
        if (isDisabled) return;
        inputRef.current?.click();
    };

    const handleEmptyKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (isDisabled) return;
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openFilePicker();
        }
    };

    const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
        if (isDisabled) return;
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        if (isDisabled) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) {
            e.dataTransfer.dropEffect = "copy";
        }
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        setIsDragging(false);
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (isDisabled) return;
        const dropped = Array.from(e.dataTransfer?.files ?? []);
        handleIncomingFiles(dropped);
    };

    const handleRemoveItem = (item: PreviewItem) => {
        if (isDisabled) return;
        if (item.source === "current") {
            onRemoveCurrentFile?.();
            return;
        }
        if (typeof item.fileIndex === "number") {
            const next = selectedFiles.filter((_, idx) => idx !== item.fileIndex);
            updateSelectedFiles(next);
        }
    };

    const getEffectiveKind = (item: PreviewItem): FilePreviewKind => {
        const failKey = `${item.key}:${item.src}`;
        return failedMedia[failKey] ? "file" : item.kind;
    };

    const markMediaFailed = (item: PreviewItem) => {
        if (!item.src) return;
        const failKey = `${item.key}:${item.src}`;
        setFailedMedia((prev) => (prev[failKey] ? prev : { ...prev, [failKey]: true }));
    };

    const openPreview = (item: PreviewItem) => {
        if (!enablePreviewModal || !item.src || isDisabled) return;
        setPreviewKey(item.key);
    };

    const canRemoveItem = (item: PreviewItem) =>
        item.source === "new" || Boolean(onRemoveCurrentFile);

    const renderFloatingControls = (item: PreviewItem, compact: boolean) => {
        const showExternalFallback = !enablePreviewModal && Boolean(item.src);
        const removable = canRemoveItem(item);

        return (
            <div
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                className="relative flex items-center justify-between gap-2 rounded-full px-2.5 py-1 min-w-0 max-w-full"
            >
                <div
                    aria-hidden="true"
                    className="glass-sm glass-overlay absolute inset-0 rounded-full pointer-events-none"
                />

                <div className="relative flex items-center gap-1.5 min-w-0 ps-1">
                    <Typography
                        variant="xxs"
                        weight="medium"
                        className="truncate text-foreground"
                        title={item.name}
                    >
                        {item.name}
                    </Typography>
                    {!compact && typeof item.size === "number" && (
                        <Typography
                            variant="xxs"
                            className="shrink-0 text-muted-foreground"
                        >
                            · {formatBytes(item.size)}
                        </Typography>
                    )}
                </div>

                <div className="relative flex items-center gap-0.5 shrink-0">
                    {showExternalFallback && (
                        <Button
                            href={item.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="ghost"
                            size="icon-xs"
                            surfaceStyle={surfaceStyle}
                            aria-label={`Open ${item.name} in new tab`}
                            title="Open in new tab"
                        >
                            <ExternalLinkIcon className="size-3.5" />
                        </Button>
                    )}

                    {!compact && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            disabled={isDisabled}
                            surfaceStyle={surfaceStyle}
                            leftIcon={<RefreshCwIcon className="size-3" />}
                            onClick={openFilePicker}
                        >
                            Replace
                        </Button>
                    )}

                    {removable && (
                        <Button
                            type="button"
                            variant="ghost-destructive"
                            size="icon-xs"
                            disabled={isDisabled}
                            surfaceStyle={surfaceStyle}
                            aria-label={`Remove ${item.name}`}
                            title="Remove"
                            onClick={() => handleRemoveItem(item)}
                        >
                            <Trash2Icon className="size-3.5" />
                        </Button>
                    )}
                </div>
            </div>
        );
    };

    const renderPreviewSurface = (item: PreviewItem, compact: boolean) => {
        const kind = getEffectiveKind(item);
        const canPreview = enablePreviewModal && Boolean(item.src);
        const isMedia = (kind === "image" || kind === "video") && Boolean(item.src);
        const badgeLabel = item.source === "current" ? "Current" : "New";

        if (!isMedia) {
            const DocIcon = kind === "pdf" ? FileTextIcon : FileIcon;
            const showExternalFallback = !enablePreviewModal && Boolean(item.src);

            return (
                <div
                    key={item.key}
                    className={cn(
                        "relative flex items-center justify-between gap-3",
                        compact
                            ? "rounded-2xl bg-(--aure-inset-background) px-3 py-2.5"
                            : "px-4 py-3.5",
                        topRightAction && !compact && "pe-12"
                    )}
                >
                    <div
                        role={canPreview ? "button" : undefined}
                        tabIndex={canPreview && !isDisabled ? 0 : undefined}
                        aria-label={canPreview ? `Preview ${item.name}` : undefined}
                        onClick={canPreview ? () => openPreview(item) : undefined}
                        onKeyDown={
                            canPreview
                                ? (e) => {
                                      if (e.key === "Enter" || e.key === " ") {
                                          e.preventDefault();
                                          openPreview(item);
                                      }
                                  }
                                : undefined
                        }
                        className={cn(
                            "flex items-center gap-3 min-w-0 flex-1",
                            canPreview &&
                                !isDisabled &&
                                "cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                        )}
                    >
                        <DocIcon className="size-6 shrink-0 text-primary" />

                        <div className="flex flex-col min-w-0 gap-0.5">
                            <Typography
                                variant="xs"
                                weight="medium"
                                className="truncate text-foreground"
                                title={item.name}
                            >
                                {item.name}
                            </Typography>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <Badge
                                    variant={
                                        item.source === "current"
                                            ? "secondary"
                                            : "default"
                                    }
                                    size="xs"
                                    surfaceStyle={surfaceStyle}
                                >
                                    {badgeLabel}
                                </Badge>
                                {item.extension && (
                                    <Typography
                                        variant="xxs"
                                        className="text-muted-foreground"
                                    >
                                        {item.extension}
                                    </Typography>
                                )}
                                {typeof item.size === "number" && (
                                    <Typography
                                        variant="xxs"
                                        className="text-muted-foreground"
                                    >
                                        · {formatBytes(item.size)}
                                    </Typography>
                                )}
                            </div>
                        </div>
                    </div>

                    <div
                        className="flex items-center gap-1 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                    >
                        {showExternalFallback && (
                            <Button
                                href={item.src}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="ghost"
                                size="icon-xs"
                                surfaceStyle={surfaceStyle}
                                aria-label={`Open ${item.name} in new tab`}
                                title="Open in new tab"
                            >
                                <ExternalLinkIcon className="size-3.5" />
                            </Button>
                        )}

                        {!compact && (
                            <Button
                                type="button"
                                variant="primary"
                                size="xs"
                                disabled={isDisabled}
                                surfaceStyle={surfaceStyle}
                                leftIcon={<RefreshCwIcon className="size-3" />}
                                onClick={openFilePicker}
                            >
                                Replace
                            </Button>
                        )}

                        {canRemoveItem(item) && (
                            <Button
                                type="button"
                                variant="ghost-destructive"
                                size="icon-xs"
                                disabled={isDisabled}
                                surfaceStyle={surfaceStyle}
                                aria-label={`Remove ${item.name}`}
                                title="Remove"
                                onClick={() => handleRemoveItem(item)}
                            >
                                <Trash2Icon className="size-3.5" />
                            </Button>
                        )}
                    </div>
                </div>
            );
        }

        return (
            <div
                key={item.key}
                className={cn(
                    "group relative w-full overflow-hidden",
                    compact
                        ? "h-36 rounded-2xl bg-(--aure-inset-background)"
                        : "min-h-36 max-h-64 rounded-[inherit]"
                )}
            >
                <div
                    role={canPreview ? "button" : undefined}
                    tabIndex={canPreview && !isDisabled ? 0 : undefined}
                    aria-label={canPreview ? `Preview ${item.name}` : undefined}
                    onClick={canPreview ? () => openPreview(item) : undefined}
                    onKeyDown={
                        canPreview
                            ? (e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                      e.preventDefault();
                                      openPreview(item);
                                  }
                              }
                            : undefined
                    }
                    className={cn(
                        "flex-center w-full h-full",
                        compact ? "h-36 p-2" : "min-h-36 max-h-64 p-3 pb-12",
                        canPreview &&
                            !isDisabled &&
                            "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                    )}
                >
                    {kind === "image" ? (
                        <img
                            src={item.src}
                            alt={item.name}
                            onError={() => markMediaFailed(item)}
                            className={cn(
                                "w-full object-contain rounded-xl transition-transform duration-200",
                                compact ? "max-h-28" : "max-h-48",
                                canPreview && !isDisabled && "group-hover:scale-[1.01]"
                            )}
                        />
                    ) : (
                        <div className="relative w-full h-full flex-center">
                            <video
                                src={item.src}
                                muted
                                playsInline
                                preload="metadata"
                                onError={() => markMediaFailed(item)}
                                className={cn(
                                    "w-full object-contain rounded-xl",
                                    compact ? "max-h-28" : "max-h-48"
                                )}
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 flex-center"
                            >
                                <span className="relative rounded-full p-2.5 text-foreground">
                                    <span
                                        aria-hidden="true"
                                        className="glass-sm glass-overlay absolute inset-0 rounded-full pointer-events-none"
                                    />
                                    <PlayIcon className="relative size-4 fill-current" />
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="pointer-events-none absolute top-2.5 start-2.5 z-10 flex items-center gap-1.5">
                    <Badge
                        variant={item.source === "current" ? "secondary" : "default"}
                        size="xs"
                        surfaceStyle={surfaceStyle}
                        className="glass-overlay"
                    >
                        {badgeLabel}
                    </Badge>
                </div>

                {canPreview && !isDisabled && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2.5 end-2.5 z-10 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                    >
                        {!topRightAction && (
                            <span className="relative inline-flex items-center justify-center rounded-full p-1.5 text-foreground">
                                <span
                                    aria-hidden="true"
                                    className="glass-sm glass-overlay absolute inset-0 rounded-full pointer-events-none"
                                />
                                <Maximize2Icon className="relative size-3" />
                            </span>
                        )}
                    </div>
                )}

                <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex justify-center">
                    {renderFloatingControls(item, compact)}
                </div>
            </div>
        );
    };

    const previewModalKind = previewItem ? getEffectiveKind(previewItem) : "file";

    return (
        <div
            data-style={surfaceStyle}
            className={cn("flex flex-col gap-2", className)}
            {...props}
        >
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                disabled={isDisabled}
                onChange={handleInputChange}
                className="sr-only"
                tabIndex={-1}
            />

            <div
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                    "relative rounded-3xl transition-[box-shadow] duration-200 overflow-hidden",
                    validationError && "ring-2 ring-destructive/70",
                    isDragging && !validationError && "ring-2 ring-primary/70",
                    disabled && "grayscale pointer-events-none",
                    dropzoneClassName
                )}
            >
                <div
                    aria-hidden="true"
                    className="glass bg-(--aure-inset-background)! absolute inset-0 rounded-[inherit] pointer-events-none"
                />

                {topRightAction && (
                    <div
                        className="absolute top-2.5 end-2.5 z-20"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                    >
                        {topRightAction}
                    </div>
                )}

                {!hasItems ? (
                    <div
                        role="button"
                        tabIndex={isDisabled ? -1 : 0}
                        aria-disabled={isDisabled || undefined}
                        onClick={openFilePicker}
                        onKeyDown={handleEmptyKeyDown}
                        className={cn(
                            "relative flex flex-col items-center justify-center gap-2 px-5 py-6 text-center transition-colors rounded-[inherit]",
                            !isDisabled &&
                                "cursor-pointer hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                            isDragging && "bg-primary/10",
                            topRightAction && "pt-10"
                        )}
                    >
                        {loading ? (
                            <Loader2Icon className="size-6 animate-spin text-primary" />
                        ) : (
                            <UploadCloudIcon
                                className={cn(
                                    "size-6 transition-colors",
                                    isDragging ? "text-primary" : "text-muted-foreground"
                                )}
                            />
                        )}

                        <div className="flex flex-col gap-0.5">
                            <Typography variant="xs" weight="medium">
                                {loading
                                    ? "Uploading..."
                                    : placeholder ||
                                      (multiple
                                          ? "Drop files here or click to browse"
                                          : "Drop file here or click to browse")}
                            </Typography>
                            <Typography
                                variant="xxs"
                                className="text-muted-foreground"
                            >
                                Drag and drop or select from your device
                            </Typography>
                        </div>

                        {(acceptChips.length > 0 || typeof maxSize === "number") && (
                            <div className="flex flex-wrap items-center justify-center gap-1 pt-0.5">
                                {acceptChips.map((chip) => (
                                    <Badge
                                        key={chip}
                                        variant="secondary"
                                        size="xs"
                                        surfaceStyle={surfaceStyle}
                                    >
                                        {chip}
                                    </Badge>
                                ))}
                                {typeof maxSize === "number" && (
                                    <Badge
                                        variant="secondary"
                                        size="xs"
                                        surfaceStyle={surfaceStyle}
                                    >
                                        Max {formatBytes(maxSize)}
                                    </Badge>
                                )}
                            </div>
                        )}
                    </div>
                ) : multiple ? (
                    <div
                        className={cn(
                            "relative flex flex-col gap-2.5 p-2.5 sm:p-3",
                            topRightAction && "pt-10"
                        )}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {displayItems.map((item) =>
                                renderPreviewSurface(item, true)
                            )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                            <Typography
                                variant="xxs"
                                className="text-muted-foreground"
                            >
                                {displayItems.length}{" "}
                                {displayItems.length === 1 ? "file" : "files"}
                                {typeof maxSize === "number"
                                    ? ` · Max ${formatBytes(maxSize)}`
                                    : ""}
                            </Typography>

                            <Button
                                type="button"
                                variant="primary"
                                size="xs"
                                disabled={isDisabled}
                                surfaceStyle={surfaceStyle}
                                leftIcon={<PlusIcon className="size-3.5" />}
                                onClick={openFilePicker}
                            >
                                Add files
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="relative">
                        {renderPreviewSurface(displayItems[0], false)}
                    </div>
                )}

                {validationError && (
                    <div
                        role="alert"
                        className="relative mx-2.5 mb-2.5 flex items-center justify-between gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 px-3 py-1.5 text-destructive"
                    >
                        <div className="flex items-center gap-2 min-w-0">
                            <AlertCircleIcon className="size-3.5 shrink-0" />
                            <Typography
                                variant="xs"
                                className="text-destructive wrap-break-word"
                            >
                                {validationError}
                            </Typography>
                        </div>
                        <Button
                            type="button"
                            variant="ghost-destructive"
                            size="icon-xs"
                            surfaceStyle={surfaceStyle}
                            aria-label="Dismiss error"
                            onClick={(e) => {
                                e.stopPropagation();
                                setValidationError(null);
                            }}
                        >
                            <XIcon className="size-3.5" />
                        </Button>
                    </div>
                )}

                {isDragging && hasItems && (
                    <div className="pointer-events-none absolute inset-0 z-30 glass glass-overlay rounded-[inherit] flex-center flex-col gap-1.5 p-4 text-center">
                        <UploadCloudIcon className="size-6 text-primary" />
                        <Typography variant="xs" weight="semibold">
                            {multiple ? "Drop to add files" : "Drop to replace file"}
                        </Typography>
                    </div>
                )}

                {loading && hasItems && (
                    <div className="absolute inset-0 z-30 glass glass-overlay rounded-[inherit] flex-center flex-col gap-1.5 p-4 text-center">
                        <Loader2Icon className="size-6 animate-spin text-primary" />
                        <Typography variant="xs" weight="medium">
                            Uploading...
                        </Typography>
                    </div>
                )}
            </div>

            {enablePreviewModal && (
                <ModalWrapper
                    open={Boolean(previewItem)}
                    onClose={() => setPreviewKey(null)}
                    size="xl"
                    surfaceStyle={surfaceStyle}
                >
                    {previewItem && (
                        <div className="relative rounded-3xl p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-4 md:p-5 flex flex-col gap-4 w-full overflow-hidden">
                            <div
                                aria-hidden="true"
                                className="glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
                            />
                            <ModalHeader
                                title={previewItem.name}
                                onClose={() => setPreviewKey(null)}
                                surfaceStyle={surfaceStyle}
                            />

                            <div className="flex-center min-h-0 flex-1 overflow-hidden rounded-2xl border border-border bg-(--aure-inset-background)">
                                {previewModalKind === "image" && previewItem.src ? (
                                    <img
                                        src={previewItem.src}
                                        alt={previewItem.name}
                                        onError={() => markMediaFailed(previewItem)}
                                        className="max-h-[60vh] w-full object-contain"
                                    />
                                ) : previewModalKind === "video" && previewItem.src ? (
                                    <video
                                        src={previewItem.src}
                                        controls
                                        autoPlay
                                        onError={() => markMediaFailed(previewItem)}
                                        className="max-h-[60vh] w-full"
                                    />
                                ) : previewModalKind === "pdf" && previewItem.src ? (
                                    <iframe
                                        src={previewItem.src}
                                        title={previewItem.name}
                                        className="h-[60vh] w-full bg-card"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center gap-2 p-8 text-center">
                                        <FileIcon className="size-8 text-muted-foreground" />
                                        <Typography variant="sm" weight="medium">
                                            {previewItem.name}
                                        </Typography>
                                        <Typography
                                            variant="xs"
                                            className="text-muted-foreground"
                                        >
                                            Preview is not available for this file type.
                                        </Typography>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <Badge
                                        variant={
                                            previewItem.source === "current"
                                                ? "secondary"
                                                : "default"
                                        }
                                        size="xs"
                                        surfaceStyle={surfaceStyle}
                                    >
                                        {previewItem.source === "current"
                                            ? "Current"
                                            : "New"}
                                    </Badge>
                                    {previewItem.extension && (
                                        <Badge
                                            variant="secondary"
                                            size="xs"
                                            surfaceStyle={surfaceStyle}
                                        >
                                            {previewItem.extension}
                                        </Badge>
                                    )}
                                    {typeof previewItem.size === "number" && (
                                        <Typography
                                            variant="xs"
                                            className="text-muted-foreground"
                                        >
                                            {formatBytes(previewItem.size)}
                                        </Typography>
                                    )}
                                </div>

                                {previewItem.src && (
                                    <Button
                                        href={previewItem.src}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        variant="primary"
                                        size="sm"
                                        surfaceStyle={surfaceStyle}
                                        leftIcon={
                                            <ExternalLinkIcon className="size-3.5" />
                                        }
                                    >
                                        Open in new tab
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}
                </ModalWrapper>
            )}
        </div>
    );
}

export default FileUpload;
