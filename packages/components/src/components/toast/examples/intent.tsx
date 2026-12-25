"use client";

import {
  Button,
  Toast,
  ToastCloseButton,
  ToastContent,
  ToastQueue,
  ToastRegion,
  ToastTitle,
} from "@ui-kit.ai/components";

const toastQueue = new ToastQueue<{
  intent: "error" | "success";
  title: string;
}>();

export default function ToastIntent() {
  return (
    <div className="flex gap-2" data-example-layout>
      <Button
        onPress={() =>
          toastQueue.add(
            { intent: "success", title: "Changes saved" },
            { timeout: 5000 },
          )
        }
        variant="secondary"
      >
        Succeed
      </Button>
      <Button
        onPress={() =>
          toastQueue.add(
            { intent: "error", title: "Couldn’t save changes" },
            { timeout: 5000 },
          )
        }
        variant="secondary"
      >
        Fail
      </Button>

      <ToastRegion queue={toastQueue}>
        {({ toast }) => (
          <Toast intent={toast.content.intent} toast={toast}>
            <ToastContent>
              <ToastTitle>{toast.content.title}</ToastTitle>
            </ToastContent>
            <ToastCloseButton />
          </Toast>
        )}
      </ToastRegion>
    </div>
  );
}
