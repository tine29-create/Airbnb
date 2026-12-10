import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Textarea } from "./Textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Message the host",
    placeholder: "Optional placeholder text",
    onChange: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    helperText: { control: "text" },
    invalid: { control: "boolean" },
    label: { control: "text" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-textarea");
    await expect(root).toBeInTheDocument();
    const textarea = canvas.getByRole("textbox");
    await expect(textarea).toHaveAttribute("placeholder", "Optional placeholder text");
  },
};

export const Sm: Story = {
  args: { size: "sm" },
};

export const Md: Story = {
  args: { size: "md" },
};

export const Lg: Story = {
  args: { size: "lg" },
};

export const WithHelperText: Story = {
  args: { helperText: "Saved together with the lock diff" },
};

export const Invalid: Story = {
  args: { invalid: true, helperText: "This field is required" },
};

export const Disabled: Story = {
  args: { disabled: true, placeholder: "Disabled textarea" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole("textbox");
    await expect(textarea).toBeDisabled();
  },
};

export const Interaction: Story = {
  args: {
    label: "Message the host",
    placeholder: "Type your message",
    helperText: "Your message will be sent to the host",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole("textbox");

    await step("Focus the textarea", async () => {
      await userEvent.click(textarea);
      await expect(textarea).toHaveFocus();
    });

    await step("Type text", async () => {
      await userEvent.type(textarea, "Hello, I would like to book your place!");
      await expect(textarea).toHaveValue("Hello, I would like to book your place!");
    });

    await step("Tab away", async () => {
      await userEvent.tab();
      await expect(textarea).not.toHaveFocus();
    });
  },
};

/** Every Figma variant side by side, to compare with Figma — Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Textarea {...args} size={size} />
        </div>
      ))}
    </div>
  ),
};
