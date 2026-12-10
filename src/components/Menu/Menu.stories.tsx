import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Menu } from "./Menu";
import { useState } from "react";

const meta = {
  title: "Components/Menu",
  component: Menu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 400 } },
  },
  args: {
    open: true,
    items: [
      { value: "signup", label: "Sign up", semibold: true },
      { value: "login", label: "Log in" },
      { value: "host-home", label: "Host your home", divider: true },
      { value: "host-experience", label: "Host an experience" },
      { value: "help", label: "Help" },
    ],
  },
  argTypes: {
    open: { control: "boolean" },
    align: { control: "inline-radio", options: ["start", "end"] },
  },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-menu")).toBeInTheDocument();
    await expect(canvas.getAllByRole("menuitem")).toHaveLength(5);
  },
};

export const WithDisabledItem: Story = {
  args: {
    items: [
      { value: "signup", label: "Sign up", semibold: true },
      { value: "login", label: "Log in" },
      { value: "host-home", label: "Host your home", divider: true, disabled: true },
      { value: "host-experience", label: "Host an experience" },
      { value: "help", label: "Help" },
    ],
  },
};

export const Closed: Story = {
  args: { open: false },
};

/** Interactive demo with state management */
export const Interactive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    const [selected, setSelected] = useState<string | null>(null);
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <button type="button" onClick={() => setOpen(!open)}>
          {open ? "Close menu" : "Open menu"}
        </button>
        {selected && <p>Selected: {selected}</p>}
        <Menu
          {...args}
          open={open}
          onOpenChange={setOpen}
          onItemClick={(value) => {
            setSelected(value);
            setOpen(false);
          }}
        />
      </div>
    );
  },
};

/** Airbnb-style user menu matching the Figma design */
export const FigmaDesign: Story = {
  parameters: { controls: { disable: true } },
  args: {
    items: [
      { value: "signup", label: "Sign up", semibold: true },
      { value: "login", label: "Log in" },
      { value: "host-home", label: "Host your home", divider: true },
      { value: "host-experience", label: "Host an experience" },
      { value: "help", label: "Help" },
    ],
  },
};
