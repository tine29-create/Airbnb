import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Input } from "./Input";

const calendarIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden focusable="false">
    <path
      d="M13.333 2.00008H12.6663V0.666748H11.333V2.00008H4.66634V0.666748H3.33301V2.00008H2.66634C1.93301 2.00008 1.33301 2.60008 1.33301 3.33341V14.0001C1.33301 14.7334 1.93301 15.3334 2.66634 15.3334H13.333C14.0663 15.3334 14.6663 14.7334 14.6663 14.0001V3.33341C14.6663 2.60008 14.0663 2.00008 13.333 2.00008ZM13.333 14.0001H2.66634V5.33342H13.333V14.0001Z"
      fill="currentColor"
    />
  </svg>
);

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    placeholder: "Placeholder text",
    onChange: fn(),
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-input");
    await expect(root).toBeInTheDocument();
    const input = canvas.getByRole("textbox");
    await expect(input).toHaveAttribute("placeholder", "Placeholder text");
  },
};

export const WithLabel: Story = {
  args: { label: "Label" },
};

export const WithHelperText: Story = {
  args: { helperText: "Optional helper text" },
};

export const WithIcon: Story = {
  args: { icon: calendarIcon },
};

export const Full: Story = {
  args: {
    label: "Label",
    helperText: "Optional helper text",
    icon: calendarIcon,
  },
};

export const Filled: Story = {
  args: {
    label: "Label",
    defaultValue: "Filling the input with real text",
    helperText: "Optional helper text",
    icon: calendarIcon,
  },
};

export const Error: Story = {
  args: {
    label: "Label",
    error: "Error message",
  },
};

export const ErrorFull: Story = {
  args: {
    label: "Label",
    error: "Error message",
    icon: calendarIcon,
  },
};

export const Disabled: Story = {
  args: {
    label: "Label",
    disabled: true,
    placeholder: "Disabled input",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await expect(input).toBeDisabled();
  },
};

export const Interaction: Story = {
  args: {
    label: "Label",
    helperText: "Type something",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");

    await step("Focus the input", async () => {
      await userEvent.click(input);
      await expect(input).toHaveFocus();
    });

    await step("Type text", async () => {
      await userEvent.type(input, "Hello world");
      await expect(input).toHaveValue("Hello world");
    });

    await step("Tab away", async () => {
      await userEvent.tab();
      await expect(input).not.toHaveFocus();
    });
  },
};
