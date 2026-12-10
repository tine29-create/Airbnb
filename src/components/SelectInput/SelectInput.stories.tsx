import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { SelectInput } from "./SelectInput";

const sampleItems = [
  { value: "visa", label: "Visa •••• 1234" },
  { value: "mastercard", label: "Mastercard •••• 5678" },
  { value: "amex", label: "Amex •••• 9012" },
];

const ccIcon = (
  <svg width="42" height="31" viewBox="0 0 42 31" fill="none" aria-hidden focusable="false">
    <rect x="1" y="1" width="40" height="29" rx="2" stroke="currentColor" strokeWidth="2" />
    <line x1="2" y1="7" x2="40" y2="7" stroke="currentColor" strokeWidth="2" />
    <circle cx="32" cy="25" r="1" fill="currentColor" />
    <circle cx="36" cy="25" r="1" fill="currentColor" />
  </svg>
);

const meta = {
  title: "Components/SelectInput",
  component: SelectInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    placeholder: "Placeholder text",
    items: sampleItems,
    onValueChange: fn(),
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof SelectInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-selectinput");
    await expect(root).toBeInTheDocument();
  },
};

export const WithLabel: Story = {
  args: { label: "Label" },
};

export const WithIcon: Story = {
  args: { icon: ccIcon },
};

export const WithLabelAndIcon: Story = {
  args: { label: "Label", icon: ccIcon },
};

export const Loading: Story = {
  args: { loading: true },
};

export const LoadingWithLabel: Story = {
  args: { loading: true, label: "Label" },
};

export const LoadingWithLabelAndIcon: Story = {
  args: { loading: true, label: "Label", icon: ccIcon },
};

export const Selected: Story = {
  args: { value: "visa", label: "Payment method", icon: ccIcon },
};

export const Open: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    await expect(canvas.getByRole("listbox")).toBeVisible();
  },
};

export const SelectOption: Story = {
  args: { label: "Payment method" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    const listbox = canvas.getByRole("listbox");
    await expect(listbox).toBeVisible();
    const options = within(listbox).getAllByRole("option");
    await userEvent.click(options[1]!);
    await expect(listbox).not.toBeVisible();
    await expect(args.onValueChange).toHaveBeenCalledWith("mastercard");
  },
};

export const KeyboardNavigation: Story = {
  args: { label: "Payment method" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    trigger.focus();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("listbox")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByRole("listbox")).not.toBeInTheDocument();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const DisabledNoOpen: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    await expect(canvas.queryByRole("listbox")).not.toBeInTheDocument();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const LoadingNoOpen: Story = {
  args: { loading: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await expect(trigger).toBeDisabled();
    await expect(canvas.queryByRole("listbox")).not.toBeInTheDocument();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

/** Every Figma variant combination side by side (Label On/Off × Icon On/Off × State). */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 520 }}>
      {/* Default state */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <SelectInput placeholder="Placeholder text" items={sampleItems} />
        </div>
        <div style={{ flex: 1 }}>
          <SelectInput placeholder="Placeholder text" icon={ccIcon} items={sampleItems} />
        </div>
      </div>
      {/* Default + Label */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <SelectInput label="Label" placeholder="Placeholder text" items={sampleItems} />
        </div>
      </div>
      {/* Loading state */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <SelectInput loading placeholder="Placeholder text" items={sampleItems} />
        </div>
        <div style={{ flex: 1 }}>
          <SelectInput loading label="Label" placeholder="Placeholder text" items={sampleItems} />
        </div>
      </div>
      {/* Loading + Label + Icon */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <SelectInput loading label="Label" placeholder="Placeholder text" icon={ccIcon} items={sampleItems} />
        </div>
      </div>
      {/* Disabled */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <SelectInput disabled placeholder="Placeholder text" items={sampleItems} />
        </div>
      </div>
    </div>
  ),
};
