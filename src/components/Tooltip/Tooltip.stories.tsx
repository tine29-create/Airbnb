/* @ds-generated 53de22f1e3512004 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tooltip (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tooltip } from "./Tooltip";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 360 } },
  },
  args: { title: "Only semantic tokens may be referenced", children: "Token rules", direction: "top" },
  argTypes: {
    direction: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    title: { control: "text" },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Top: Story = {
  args: { direction: "top" },
  play: async ({ canvasElement }) => {
    const canvas = within(document.body);
    void canvasElement;
    await expect(canvas.getByTestId("ds-tooltip")).toBeInTheDocument();
  },
};

export const Bottom: Story = {
  args: { direction: "bottom" },
};

export const Left: Story = {
  args: { direction: "left" },
};

export const Right: Story = {
  args: { direction: "right" },
};

export const CloseCallback: Story = {
  args: { direction: "top", onClose: fn() },
  play: async ({ canvasElement, args }) => {
    void canvasElement;
    const canvas = within(document.body);
    const closeBtn = await canvas.findByTestId("ds-tooltip-close");
    await userEvent.click(closeBtn);
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
};

/** Every Figma variant side by side, to compare with Figma — Direction. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["top","bottom","left","right"] as const).map((direction) => (
        <div key={direction} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Tooltip {...args} direction={direction} />
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(visible)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
