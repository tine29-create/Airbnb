import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CalloutIcon } from "./CalloutIcon";

const FIGMA_URL =
  "https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=235-2613";

const meta = {
  title: "Components/CalloutIcon",
  component: CalloutIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  argTypes: {
    type: {
      control: "select",
      options: ["diamond", "tags", "clock"],
    },
  },
} satisfies Meta<typeof CalloutIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout-icon")).toBeInTheDocument();
  },
};

export const Diamond: Story = {
  args: {
    type: "diamond",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icon = canvas.getByTestId("ds-callout-icon");
    await expect(icon).toBeInTheDocument();
    await expect(icon).toHaveAttribute("aria-hidden", "true");
  },
};

export const Tags: Story = {
  args: {
    type: "tags",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icon = canvas.getByTestId("ds-callout-icon");
    await expect(icon).toBeInTheDocument();
    await expect(icon).toHaveClass("ds-callout-icon--tags");
  },
};

export const Clock: Story = {
  args: {
    type: "clock",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icon = canvas.getByTestId("ds-callout-icon");
    await expect(icon).toBeInTheDocument();
    await expect(icon).toHaveClass("ds-callout-icon--clock");
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <CalloutIcon type="diamond" />
        <p style={{ fontSize: "12px", marginTop: "8px" }}>Diamond</p>
      </div>
      <div style={{ textAlign: "center" }}>
        <CalloutIcon type="tags" />
        <p style={{ fontSize: "12px", marginTop: "8px" }}>Tags</p>
      </div>
      <div style={{ textAlign: "center" }}>
        <CalloutIcon type="clock" />
        <p style={{ fontSize: "12px", marginTop: "8px" }}>Clock</p>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icons = canvas.getAllByTestId("ds-callout-icon");
    await expect(icons).toHaveLength(3);
  },
};
