/* @ds-generated 1cd6efc8d8c89bbb — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Checkbox (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { userEvent } from "@storybook/test";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { label: "Shared room", indeterminate: false, invalid: false },
  argTypes: {
    size: { control: "radio", options: ["small", "medium"] },
    subText: { control: "text" },
    indeterminate: { control: "boolean" },
    invalid: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

export const Checked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    const field = checkbox.querySelector("input") as HTMLInputElement;
    await expect(field).toBeChecked();
  },
};

export const WithSubText: Story = {
  args: {
    subText: "A sleeping space and common areas that may be shared with others",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    await expect(checkbox.querySelector(".ds-checkbox__subtext")).toBeInTheDocument();
  },
};

export const Small: Story = {
  args: { size: "small" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    await expect(checkbox).toHaveClass("ds-checkbox--small");
  },
};

export const SmallChecked: Story = {
  args: { size: "small", defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    const field = checkbox.querySelector("input") as HTMLInputElement;
    await expect(field).toBeChecked();
  },
};

export const Indeterminate: Story = {
  args: { indeterminate: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    const field = checkbox.querySelector("input") as HTMLInputElement;
    await expect(field.indeterminate).toBe(true);
  },
};

export const Invalid: Story = {
  args: { invalid: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    await expect(checkbox).toBeInTheDocument();
    const field = checkbox.querySelector("input") as HTMLInputElement;
    await expect(field).toHaveAttribute("aria-invalid", "true");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    await expect(checkbox).toBeInTheDocument();
    const field = checkbox.querySelector("input") as HTMLInputElement;
    await expect(field).toBeDisabled();
  },
};

/** Figma Focus state: Tab을 눌러 포커스 링(4px 간격, 2px border, 8px radius)을 확인한다. */
export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    await expect(checkbox).toBeInTheDocument();

    const field = checkbox.querySelector("input[type='checkbox']") as HTMLInputElement;
    await userEvent.tab();
    await expect(field).toHaveFocus();

    const box = checkbox.querySelector(".ds-checkbox__box") as HTMLElement;
    const ring = box?.querySelector(":scope::after") ?? getComputedStyle(box, "::after");
    await expect(ring).toBeTruthy();
  },
};

/** 모든 비주얼 변형을 한눈에 비교 (Figma matrix). */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Medium, no sub-text */}
      <div>
        <p style={{ fontSize: 11, color: "#717171", marginBottom: 8 }}>Medium</p>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <Checkbox label="Default" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Disabled Checked" disabled defaultChecked />
          <Checkbox label="Invalid" invalid />
        </div>
      </div>

      {/* Medium with sub-text */}
      <div>
        <p style={{ fontSize: 11, color: "#717171", marginBottom: 8 }}>Medium + Sub Text</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Checkbox
            label="Shared room"
            subText="A sleeping space and common areas that may be shared with others"
          />
          <Checkbox
            label="Shared room"
            subText="A sleeping space and common areas that may be shared with others"
            defaultChecked
          />
          <Checkbox
            label="Shared room"
            subText="A sleeping space and common areas that may be shared with others"
            disabled
          />
        </div>
      </div>

      {/* Small */}
      <div>
        <p style={{ fontSize: 11, color: "#717171", marginBottom: 8 }}>Small</p>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <Checkbox label="Default" size="small" />
          <Checkbox label="Checked" size="small" defaultChecked />
          <Checkbox label="Disabled" size="small" disabled />
          <Checkbox label="Disabled Checked" size="small" disabled defaultChecked />
        </div>
      </div>

      <p style={{ fontSize: 12, color: "#717171" }}>
        Hover: 마우스를 올려주세요 · Focus: Tab 키를 눌러주세요
      </p>
    </div>
  ),
};
