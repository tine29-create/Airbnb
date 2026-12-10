import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, userEvent, fn } from "@storybook/test";
import { SearchPillBar } from "./SearchPillBar";
import type { SearchPillBarProps } from "./SearchPillBar";

const FIGMA_URL =
  "https://www.figma.com/design/KgDzCHDACTgd5dUPczSbgN/Assignment-2---Airbnb-UI-Kit--Community-?node-id=3313-4731";

const meta = {
  title: "Components/SearchPillBar",
  component: SearchPillBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Search pill bar with four input segments and a search button." } },
  },
} satisfies Meta<typeof SearchPillBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onSearchClick: fn(),
    onFieldClick: fn(),
  } satisfies SearchPillBarProps,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-search-pill-bar")).toBeInTheDocument();

    await userEvent.click(canvas.getByTestId("ds-search-pill-bar-field-where"));
    await expect(args.onFieldClick).toHaveBeenCalledWith("where");

    await userEvent.click(canvas.getByTestId("ds-search-pill-bar-field-checkin"));
    await expect(args.onFieldClick).toHaveBeenCalledWith("checkin");

    await userEvent.click(canvas.getByTestId("ds-search-pill-bar-field-checkout"));
    await expect(args.onFieldClick).toHaveBeenCalledWith("checkout");

    await userEvent.click(canvas.getByTestId("ds-search-pill-bar-field-who"));
    await expect(args.onFieldClick).toHaveBeenCalledWith("who");

    await userEvent.click(canvas.getByTestId("ds-search-pill-bar-search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};
