import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, userEvent, fn } from "@storybook/test";
import { Navigation } from "./Navigation";
import type { NavigationProps } from "./Navigation";

const FIGMA_URL =
  "https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=235-2441";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Top-level navigation bar with search and user actions." } },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    variant: "main",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Airbnb_Logo_b%C3%A9lo.svg/250px-Airbnb_Logo_b%C3%A9lo.svg.png",
    onSearchClick: fn(),
    onBecomeHost: fn(),
    onGlobeClick: fn(),
    onMenuClick: fn(),
  } satisfies NavigationProps,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-navigation-search")).toBeInTheDocument();
    await userEvent.click(canvas.getByTestId("ds-navigation-search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-become-host"));
    await expect(args.onBecomeHost).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-globe"));
    await expect(args.onGlobeClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-menu"));
    await expect(args.onMenuClick).toHaveBeenCalledTimes(1);
  },
};

export const Stays: Story = {
  args: {
    variant: "stays",
    onSearchClick: fn(),
  } satisfies NavigationProps,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    await userEvent.click(canvas.getByTestId("ds-navigation-search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};

export const ExpandedStays: Story = {
  args: {
    variant: "expanded-stays",
    onSearchClick: fn(),
    onFieldClick: fn(),
  } satisfies NavigationProps,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    await userEvent.click(canvas.getByTestId("ds-navigation-field-where"));
    await expect(args.onFieldClick).toHaveBeenCalledWith("where");
    await userEvent.click(canvas.getByTestId("ds-navigation-field-checkin"));
    await expect(args.onFieldClick).toHaveBeenCalledWith("checkin");
    await userEvent.click(canvas.getByTestId("ds-navigation-field-checkout"));
    await expect(args.onFieldClick).toHaveBeenCalledWith("checkout");
    await userEvent.click(canvas.getByTestId("ds-navigation-field-who"));
    await expect(args.onFieldClick).toHaveBeenCalledWith("who");
    await userEvent.click(canvas.getByTestId("ds-navigation-search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};
