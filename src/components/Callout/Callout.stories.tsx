import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

const FIGMA_URL =
  "https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=235-2641";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    variant: "propertyHighlight",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["propertyHighlight", "cancelation"],
    },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PropertyHighlight: Story = {
  args: {
    variant: "propertyHighlight",
    children: (
      <>
        <strong>This is a rare find. </strong>
        <span>Hope's place on Airbnb is usually fully booked.</span>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-callout-icon")).toBeInTheDocument();
  },
};

export const Cancelation: Story = {
  args: {
    variant: "cancelation",
    title: "Your reservation",
    status: "CANCELED",
    propertyName: "tiny house, tiny farm",
    reservationCode: "XMPQKAPZ6D",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
    await expect(canvas.getByText("CANCELED")).toBeInTheDocument();
    await expect(canvas.getByText("tiny house, tiny farm")).toBeInTheDocument();
  },
};

export const CancelationWithImage: Story = {
  args: {
    variant: "cancelation",
    title: "Your reservation",
    status: "CANCELED",
    propertyName: "tiny house, tiny farm",
    reservationCode: "XMPQKAPZ6D",
    imageUrl: "https://picsum.photos/108/72",
    imageAlt: "Property photo",
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Callout variant="propertyHighlight">
        <strong>This is a rare find. </strong>
        <span>Hope's place on Airbnb is usually fully booked.</span>
      </Callout>
      <Callout
        variant="cancelation"
        title="Your reservation"
        status="CANCELED"
        propertyName="tiny house, tiny farm"
        reservationCode="XMPQKAPZ6D"
      />
    </div>
  ),
};
