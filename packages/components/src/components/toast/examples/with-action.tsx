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
import { useState } from "react";

const toastQueue = new ToastQueue<{ onUndo: () => void; title: string }>();

export default function ToastWithAction() {
  const [isArchived, setIsArchived] = useState(false);

  const onPress = () => {
    setIsArchived(true);
    toastQueue.add({
      onUndo: () => setIsArchived(false),
      title: "Project archived",
    });
  };

  return (
    <>
      <Button isDisabled={isArchived} onPress={onPress}>
        Archive project
      </Button>
      <ToastRegion queue={toastQueue}>
        {({ toast }) => (
          <Toast toast={toast}>
            <ToastContent>
              <ToastTitle>{toast.content.title}</ToastTitle>
            </ToastContent>
            <Button
              onPress={() => {
                toast.content.onUndo();
                toastQueue.close(toast.key);
              }}
              variant="secondary"
            >
              Undo
            </Button>
            <ToastCloseButton />
          </Toast>
        )}
      </ToastRegion>
    </>
  );
}
