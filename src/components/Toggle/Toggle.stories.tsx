import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Toggle } from "./Toggle";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { label: "Translation", size: "md", onClick: fn() },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
    checked: { control: "boolean" },
    label: { control: "text" },
    description: { control: "text" },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-toggle"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const WithDescription: Story = {
  args: {
    label: "Translation",
    description: "Automatically translate descriptions and reviews to English",
  },
};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const CheckedWithDescription: Story = {
  args: {
    defaultChecked: true,
    label: "Translation",
    description: "Automatically translate descriptions and reviews to English",
  },
};

export const Small: Story = {
  args: { size: "sm" },
};

/** Every Figma variant side by side, to compare with Figma. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        <Toggle label="Translation" />
        <Toggle label="Translation" defaultChecked />
      </div>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        <Toggle
          label="Translation"
          description="Automatically translate descriptions and reviews to English"
        />
        <Toggle
          label="Translation"
          description="Automatically translate descriptions and reviews to English"
          defaultChecked
        />
      </div>
    </div>
  ),
};
