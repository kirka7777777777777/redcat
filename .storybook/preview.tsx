import type { Preview } from "@storybook/nextjs";
import React from "react";
import "@/shared/styles/globals.scss";
import { ErrorNotifications } from "@/shared/ui/ErrorNotifications";

// Порталам нужны div-ы. ErrorNotifications показывает тосты при API/ErrorBoundary ошибках.
const withPortals = (Story: React.ComponentType) => (
  <>
    <div id="modal-root" />
    <div id="notifications-root" />
    <ErrorNotifications />
    <Story />
  </>
);

const preview: Preview = {
  decorators: [withPortals],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
