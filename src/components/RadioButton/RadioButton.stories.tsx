import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { userEvent } from "@storybook/test";
import { RadioButton } from "./RadioButton";

const meta = {
  title: "Components/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { label: "Option" },
  argTypes: {
    label: { control: "text" },
    subText: { control: "text" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const Checked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByTestId("ds-radiobutton");
    const field = radio.querySelector("input") as HTMLInputElement;
    await expect(field).toBeChecked();
  },
};

/** Figma: Subtext=on — label with description text below. */
export const WithSubText: Story = {
  args: {
    label: "Keypad",
    subText: "Guests can open the door with a code",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByTestId("ds-radiobutton");
    await expect(radio).toBeInTheDocument();
    await expect(canvas.getByText("Keypad")).toBeInTheDocument();
    await expect(canvas.getByText("Guests can open the door with a code")).toBeInTheDocument();
  },
};

/** Figma: Subtext=on, Checked state. */
export const WithSubTextChecked: Story = {
  args: {
    label: "Keypad",
    subText: "Guests can open the door with a code",
    defaultChecked: true,
  },
};

/** Figma Focus state: Tab을 눌러 포커스 링(32×32, 2px border, 4px gap)을 확인한다. */
export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByTestId("ds-radiobutton");
    await expect(radio).toBeInTheDocument();

    const field = radio.querySelector("input[type='radio']") as HTMLInputElement;
    await userEvent.tab();
    await expect(field).toHaveFocus();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByTestId("ds-radiobutton");
    const field = radio.querySelector("input") as HTMLInputElement;
    await expect(field).toBeDisabled();
  },
};

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByTestId("ds-radiobutton");
    const field = radio.querySelector("input") as HTMLInputElement;
    await expect(field).toBeDisabled();
    await expect(field).toBeChecked();
  },
};

/** Group mode with items — horizontal layout. */
export const Group: Story = {
  args: {
    label: "Stack to generate",
    items: [
      { value: "css", label: "Plain CSS" },
      { value: "css-modules", label: "CSS Modules" },
      { value: "tailwind", label: "Tailwind" },
      { value: "shadcn", label: "shadcn/ui" },
    ],
    defaultSelected: "css",
    orientation: "horizontal",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

/** Group mode with items — vertical layout. */
export const GroupVertical: Story = {
  args: {
    label: "Stack to generate",
    items: [
      { value: "css", label: "Plain CSS" },
      { value: "css-modules", label: "CSS Modules" },
      { value: "tailwind", label: "Tailwind" },
      { value: "shadcn", label: "shadcn/ui" },
    ],
    defaultSelected: "css",
    orientation: "vertical",
  },
};

/** Figma: Subtext=on in group mode — each item can have its own description. */
export const GroupWithSubText: Story = {
  args: {
    label: "Payment method",
    items: [
      { value: "keypad", label: "Keypad", subText: "Guests can open the door with a code" },
      { value: "smartlock", label: "Smart lock", subText: "Use the Airbnb app to unlock" },
      { value: "lockbox", label: "Lockbox" },
    ],
    defaultSelected: "keypad",
    orientation: "vertical",
  },
};

/** Click toggles the radio and fires onChange. */
export const ClickSelects: Story = {
  args: {
    label: "Choose me",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByTestId("ds-radiobutton");
    const field = radio.querySelector("input") as HTMLInputElement;
    await expect(field).not.toBeChecked();

    await step("click selects the radio", async () => {
      await userEvent.click(field);
      await expect(field).toBeChecked();
    });
  },
};

/** 모든 Figma 비주얼 변형을 한눈에 비교. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <p style={{ fontSize: 11, color: "#717171", marginBottom: 8 }}>Single radio — Subtext off</p>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <RadioButton label="Default" />
          <RadioButton label="Checked" defaultChecked />
          <RadioButton label="Disabled" disabled />
          <RadioButton label="Disabled Checked" disabled defaultChecked />
        </div>
      </div>

      <div>
        <p style={{ fontSize: 11, color: "#717171", marginBottom: 8 }}>Single radio — Subtext on (Figma: Subtext=on)</p>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <RadioButton label="Keypad" subText="Guests can open the door with a code" />
          <RadioButton label="Keypad" subText="Guests can open the door with a code" defaultChecked />
          <RadioButton label="Keypad" subText="Guests can open the door with a code" disabled />
        </div>
      </div>

      <div>
        <p style={{ fontSize: 11, color: "#717171", marginBottom: 8 }}>Group — horizontal</p>
        <RadioButton
          label="Choose one"
          items={[
            { value: "a", label: "Option A" },
            { value: "b", label: "Option B" },
            { value: "c", label: "Option C", disabled: true },
          ]}
          defaultSelected="a"
          orientation="horizontal"
        />
      </div>

      <div>
        <p style={{ fontSize: 11, color: "#717171", marginBottom: 8 }}>Group — vertical</p>
        <RadioButton
          label="Choose one"
          items={[
            { value: "a", label: "Option A" },
            { value: "b", label: "Option B" },
            { value: "c", label: "Option C", disabled: true },
          ]}
          defaultSelected="b"
          orientation="vertical"
        />
      </div>

      <div>
        <p style={{ fontSize: 11, color: "#717171", marginBottom: 8 }}>Group — with subtext</p>
        <RadioButton
          label="Payment method"
          items={[
            { value: "keypad", label: "Keypad", subText: "Guests can open the door with a code" },
            { value: "smartlock", label: "Smart lock", subText: "Use the Airbnb app to unlock" },
            { value: "lockbox", label: "Lockbox" },
          ]}
          defaultSelected="keypad"
          orientation="vertical"
        />
      </div>

      <p style={{ fontSize: 12, color: "#717171" }}>
        Hover: 마우스를 올려주세요 · Focus: Tab 키를 눌러주세요
      </p>
    </div>
  ),
};

/* Figma 의 State variant(hover, focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
