import { useState } from "react";
import { Info, Trash2 } from "lucide-react";
import {
    Button,
    ConfirmDialog,
    ItemTooltip,
    Modal,
    ModalHeader,
    Typography,
    toast,
} from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function OverlaysSection({ t }: { t: PlaygroundTranslations }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [confirmTextInput, setConfirmTextInput] = useState("");

    return (
        <>
            <SectionCard
                id="overlays"
                title={t.overlays.title}
                description={t.overlays.description}
                importPath="@aure/ui/modal"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SubGroup label={t.overlays.dialogsGroup}>
                        <div className="flex flex-wrap items-center gap-2">
                            <Button onClick={() => setModalOpen(true)}>
                                {t.overlays.openModal}
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={() => setConfirmOpen(true)}
                            >
                                {t.overlays.confirmDialog}
                            </Button>
                            <ItemTooltip
                                title={t.overlays.tooltipTitle}
                                subtitle={t.overlays.tooltipSubtitle}
                            >
                                <Button
                                    variant="muted"
                                    leftIcon={<Info className="size-4" />}
                                >
                                    {t.overlays.hoverMe}
                                </Button>
                            </ItemTooltip>
                        </div>
                    </SubGroup>

                    <SubGroup label={t.overlays.toastQueue}>
                        <div className="flex flex-wrap items-center gap-2">
                            <Button
                                size="xs"
                                variant="success"
                                onClick={() =>
                                    toast.success(t.overlays.toastSuccessMsg)
                                }
                            >
                                {t.actions.success}
                            </Button>
                            <Button
                                size="xs"
                                variant="destructive"
                                onClick={() =>
                                    toast.error(t.overlays.toastErrorMsg)
                                }
                            >
                                {t.actions.destructive}
                            </Button>
                            <Button
                                size="xs"
                                variant="warning"
                                onClick={() =>
                                    toast.warning(t.overlays.toastWarningMsg)
                                }
                            >
                                {t.actions.warning}
                            </Button>
                            <Button
                                size="xs"
                                onClick={() =>
                                    toast.info(t.overlays.toastInfoMsg)
                                }
                            >
                                {t.overlays.toastInfoLabel}
                            </Button>
                            <Button
                                size="xs"
                                variant="muted"
                                onClick={() =>
                                    toast.promise(
                                        new Promise((res) =>
                                            setTimeout(res, 1400)
                                        ),
                                        {
                                            loading: t.overlays.promiseLoading,
                                            success: t.overlays.promiseSuccess,
                                            error: t.overlays.promiseError,
                                        }
                                    )
                                }
                            >
                                {t.overlays.promise}
                            </Button>
                        </div>
                    </SubGroup>
                </div>
            </SectionCard>

            {/* Modal Demo */}
            <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
                <div className="rounded-3xl glass p-4 md:p-5 flex flex-col gap-4 w-full">
                    <ModalHeader
                        title={t.modal.title}
                        onClose={() => setModalOpen(false)}
                    />
                    <Typography variant="sm" className="text-muted-foreground">
                        {t.modal.description}
                    </Typography>
                    <div className="flex justify-end gap-2">
                        <Button
                            variant="ghost"
                            onClick={() => setModalOpen(false)}
                        >
                            {t.modal.close}
                        </Button>
                        <Button
                            onClick={() => {
                                setModalOpen(false);
                                toast.success(t.modal.confirmedToast);
                            }}
                        >
                            {t.modal.done}
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* ConfirmDialog Demo */}
            <ConfirmDialog
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                title={t.confirm.title}
                description={t.confirm.description}
                confirmText={t.confirm.confirmText}
                cancelText={t.confirm.cancelText}
                confirmVariant="destructive"
                confirmIcon={<Trash2 className="size-4" />}
                confirmInput={{
                    placeholder: t.confirm.placeholder,
                    value: confirmTextInput,
                    onChange: (e) => setConfirmTextInput(e.target.value),
                }}
                onCancel={() => {
                    setConfirmOpen(false);
                    setConfirmTextInput("");
                }}
                onConfirm={() => {
                    setConfirmOpen(false);
                    setConfirmTextInput("");
                    toast.success(t.confirm.deletedToast);
                }}
            />
        </>
    );
}
