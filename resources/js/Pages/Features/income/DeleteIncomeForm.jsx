import DangerButton from "@/Components/DangerButton";
import Modal from "@/Components/Modal";
import SecondaryButton from "@/Components/SecondaryButton";
import { useForm } from "@inertiajs/react";
import { Trash } from "lucide-react";
import { useState } from "react";

export default function DeleteIncomeForm({ id }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);

    const {
        data,
        delete: destroy,
        processing,
        reset,
        clearErrors,
    } = useForm({
        id,
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route("income.destroy", id), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);

        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-6 `}>
            <DangerButton onClick={confirmUserDeletion}>
                <Trash />
            </DangerButton>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form onSubmit={deleteUser} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900">
                        Are you sure you want to delete this income?
                    </h2>

                    <p className="mt-1 text-sm text-gray-600">
                        Once the income is deleted, all of its resources and
                        data will be permanently deleted. Please confirm you
                        would like to permanently delete the income.
                    </p>

                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={closeModal}>
                            Cancel
                        </SecondaryButton>

                        <DangerButton className="ms-3" disabled={processing}>
                            Delete Income
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
