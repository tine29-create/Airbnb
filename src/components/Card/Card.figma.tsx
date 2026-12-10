import figma from "@figma/code-connect";
import { Card } from "./Card";
import type { CardProps } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=238-2378";

figma.connect(Card, FIGMA_URL, {
  props: {
    cardType: figma.enum("cardType", {
      "Default Card": "default",
      "Sleep Card": "room",
      "Reservation Card": "reservation",
      "Reservation Confirmation Card": "confirmation",
      "Discount Card": "discount",
      "Map Card": "map",
    }),
  },
  example: ({ cardType }) => {
    const p: CardProps = {
      cardType: cardType ?? "default",
      title: "Example",
      subtitle: "Subtitle",
      dates: "Oct 23 - 28",
      price: "$289",
      priceUnit: "night",
      rating: "4.91",
    };
    return <Card {...p} />;
  },
});
