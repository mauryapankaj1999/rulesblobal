import React from "react";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { IoMdCloseCircleOutline } from "react-icons/io";

function Modal2({
  open,
  setOpen,
  close = true,
  children,
  width,
}: {
  open: boolean;
  close?: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  children: React.ReactNode;
  width?: string;
}) {
  return (
    <Dialog open={open} onClose={setOpen} className="relative z-[99999]">
      <DialogBackdrop
        transition
        style={{ backdropFilter: "blur(2px)" }}
        className="fixed inset-0 bg-[#00000080] transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      />

      <div className="fixed inset-0 z-[99999] w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center sm:items-center container mx-auto">
          <DialogPanel
            transition
            style={{
              maxWidth: `min(calc(100% - 2.5rem),${width ? width : "35rem"})`,
            }}
            className="w-full mx-auto relative transform overflow-hidden transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:py-8 data-closed:sm:translate-y-0 data-closed:sm:scale-95"
          >
            {close && (
              <button
                type="button"
                data-autofocus
                onClick={() => setOpen(false)}
                className=" text-white cursor-pointer absolute top-0 right-0 focus-visible:outline-none"
              >
                <IoMdCloseCircleOutline className="h-auto w-[22px] " />
              </button>
            )}

            {children}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

export default React.memo(Modal2);

Modal2.displayName = "Modal2";
