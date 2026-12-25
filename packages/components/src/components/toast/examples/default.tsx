"use client";

import {
  Button,
  Toast,
  ToastCloseButton,
  ToastContent,
  ToastDescription,
  ToastQueue,
  ToastRegion,
  ToastTitle,
} from "@ui-kit.ai/components";

const toastQueue = new ToastQueue<{ description: string; title: string }>();

export default function ToastDefault() {
  return (
    <>
      <Button
        onPress={() =>
          toastQueue.add(
            {
              description: "Find it in your downloads.",
              title: "Export ready",
            },
            { timeout: 5000 },
          )
        }
      >
        Export
      </Button>
      <ToastRegion queue={toastQueue}>
        {({ toast }) => (
          <Toast toast={toast}>
            <ToastContent>
              <ToastTitle>{toast.content.title}</ToastTitle>
              <ToastDescription>{toast.content.description}</ToastDescription>
            </ToastContent>
            <ToastCloseButton />
          </Toast>
        )}
      </ToastRegion>
    </>
  );
}
