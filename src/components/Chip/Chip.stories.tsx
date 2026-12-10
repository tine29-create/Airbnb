import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chip } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "1",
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
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(chip);
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
    await expect(chip).toHaveAttribute("aria-pressed", "true");

    await userEvent.click(chip);
    await expect(args.onPressedChange).toHaveBeenCalledWith(false);
    await expect(chip).toHaveAttribute("aria-pressed", "false");
  },
};

export const Selected: Story = {
  args: { defaultPressed: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toHaveAttribute("aria-pressed", "true");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeDisabled();

    await userEvent.click(chip);
    await expect(args.onPressedChange).not.toHaveBeenCalled();
  },
};

export const Controlled: Story = {
  args: { pressed: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toHaveAttribute("aria-pressed", "true");
  },
};

/** Keyboard: Tab to focus, Enter to toggle. */
export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");

    await userEvent.tab();
    await expect(chip).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
    await expect(chip).toHaveAttribute("aria-pressed", "true");
  },
};

/** All visual states side by side for Figma comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Chip>Default</Chip>
      <Chip pressed>Selected</Chip>
      <Chip disabled>Disabled</Chip>
      <Chip pressed disabled>
        Selected + Disabled
      </Chip>
    </div>
  ),
};

/* ── Map variant ── */

export const MapDefault: Story = {
  args: { variant: "map", children: "$99" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip.getAttribute("class")).toContain("ds-chip--map");
  },
};

export const MapPressed: Story = {
  args: { variant: "map", pressed: true, children: "$99" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toHaveAttribute("data-pressed", "true");
  },
};

export const MapViewed: Story = {
  args: { variant: "map", viewed: true, children: "$99" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toHaveAttribute("data-viewed", "true");
  },
};

export const MapFavorited: Story = {
  args: { variant: "map", favorited: true, children: "$99" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toHaveAttribute("data-favorited", "true");
    const svg = chip.querySelector("svg");
    await expect(svg).toBeInTheDocument();
  },
};

/** All map variant states side by side for Figma comparison. */
export const MapMatrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Chip variant="map">$99</Chip>
      <Chip variant="map" pressed>
        $99
      </Chip>
      <Chip variant="map" viewed>
        $99
      </Chip>
      <Chip variant="map" favorited>
        $99
      </Chip>
      <Chip variant="map" pressed favorited>
        $99
      </Chip>
    </div>
  ),
};
