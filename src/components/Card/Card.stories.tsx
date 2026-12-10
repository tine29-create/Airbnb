import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, userEvent, fn } from "@storybook/test";
import { Card } from "./Card";
import type { CardProps } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=238-2378";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A card displaying listing information in multiple variants." } },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    cardType: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    priceUnit: "night",
    rating: "4.91",
  } satisfies CardProps,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const fav = canvas.getByTestId("ds-card-favorite");
    await userEvent.click(fav);
    await expect(fav).toHaveAttribute("aria-pressed", "true");
  },
};

export const Room: Story = {
  args: {
    cardType: "room",
    roomName: "Bedroom 1",
    bedInfo: "1 queen bed",
  } satisfies CardProps,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    await expect(canvas.getByText("Bedroom 1")).toBeInTheDocument();
    await expect(canvas.getByText("1 queen bed")).toBeInTheDocument();
  },
};

export const Reservation: Story = {
  args: {
    cardType: "reservation",
    originalPrice: "$500",
    discountedPrice: "$440",
    rating: "4.99",
    reviewCount: "337",
    checkIn: "2/6/2023",
    checkout: "2/11/2023",
    guests: "1 guest",
    lineItems: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "-$300", isDiscount: true },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    totalLabel: "Total before taxes",
    totalAmount: "$2,400",
    onReserve: fn(),
  } satisfies CardProps,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const reserveBtn = canvas.getByTestId("ds-card-reserve");
    await expect(reserveBtn).toBeInTheDocument();
    await userEvent.click(reserveBtn);
    await expect(args.onReserve).toHaveBeenCalledTimes(1);
  },
};

export const Confirmation: Story = {
  args: {
    cardType: "confirmation",
    title: "Glacier Pines Cabin (New Hot Tub Installed!)",
    roomType: "Entire cabin",
    rating: "4.66",
    reviewCount: "110",
    isSuperhost: true,
    lineItems: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "$2,500" },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    totalLabel: "Total (USD)",
    totalAmount: "$2,400",
  } satisfies CardProps,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const Discount: Story = {
  args: {
    cardType: "discount",
    title: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    bedInfo: "1 queen bed",
    dates: "Oct 23 - 28",
    originalPrice: "$289",
    discountedPrice: "$289",
    priceUnit: "night",
    totalInfo: "$120 total",
    rating: "4.91",
    reviewCount: "484",
    isSuperhost: true,
  } satisfies CardProps,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const fav = canvas.getByTestId("ds-card-favorite");
    await userEvent.click(fav);
    await expect(fav).toHaveAttribute("aria-pressed", "true");
  },
};

export const Map: Story = {
  args: {
    cardType: "map",
    title: "Groveland, California",
    price: "$289",
    priceUnit: "night",
    dates: "Apr 17-22",
    rating: "4.91",
  } satisfies CardProps,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const fav = canvas.getByTestId("ds-card-favorite");
    await userEvent.click(fav);
    await expect(fav).toHaveAttribute("aria-pressed", "true");
  },
};
