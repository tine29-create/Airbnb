import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { PropertyType } from "./PropertyType";

const meta = {
  title: "Components/PropertyType",
  component: PropertyType,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "House",
    pressed: undefined,
    defaultPressed: false,
    disabled: false,
    onPressedChange: fn(),
  },
  argTypes: {
    pressed: { control: "boolean" },
    defaultPressed: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof PropertyType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type");
    await expect(card).toBeInTheDocument();
    await expect(card).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(card);
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
    await expect(card).toHaveAttribute("aria-pressed", "true");

    await userEvent.click(card);
    await expect(args.onPressedChange).toHaveBeenCalledWith(false);
    await expect(card).toHaveAttribute("aria-pressed", "false");
  },
};

export const Selected: Story = {
  args: { defaultPressed: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type");
    await expect(card).toHaveAttribute("aria-pressed", "true");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type");
    await expect(card).toBeDisabled();

    await userEvent.click(card);
    await expect(args.onPressedChange).not.toHaveBeenCalled();
  },
};

export const Controlled: Story = {
  args: { pressed: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type");
    await expect(card).toHaveAttribute("aria-pressed", "true");
  },
};

/** Keyboard: Tab to focus, Enter to toggle. */
export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type");

    await userEvent.tab();
    await expect(card).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
    await expect(card).toHaveAttribute("aria-pressed", "true");
  },
};

/** All visual states side by side for Figma comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
      <PropertyType>House</PropertyType>
      <PropertyType pressed>House</PropertyType>
      <PropertyType disabled>House</PropertyType>
      <PropertyType pressed disabled>
        House
      </PropertyType>
    </div>
  ),
};
