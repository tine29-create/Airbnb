import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Reviews } from "./Reviews";
import type { RatingItem } from "./Reviews";

const sampleRatings: RatingItem[] = [
  { label: "Cleanliness", value: 4.8 },
  { label: "Accuracy", value: 4.8 },
  { label: "Communication", value: 4.8 },
  { label: "Location", value: 4.8 },
  { label: "Check-in", value: 4.8 },
  { label: "Value", value: 4.8 },
];

const meta = {
  title: "Components/Reviews",
  component: Reviews,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "review",
    name: "Hanna",
    date: "January 2023",
    body: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["review", "review-scale"] },
  },
} satisfies Meta<typeof Reviews>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Review: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
  },
};

export const ReviewWithAvatar: Story = {
  args: {
    avatarSrc: "https://i.pravatar.cc/40?u=hanna",
  },
};

export const ReviewScale: Story = {
  args: {
    variant: "review-scale",
    name: undefined,
    date: undefined,
    body: undefined,
    ratings: sampleRatings,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-reviews");
    await expect(root).toBeInTheDocument();
    const bars = root.querySelectorAll('[role="progressbar"]');
    await expect(bars.length).toBe(6);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <Reviews
        variant="review"
        name="Hanna"
        date="January 2023"
        body="We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."
      />
      <Reviews variant="review-scale" ratings={sampleRatings} />
    </div>
  ),
};
