import type { ServiceBlock } from "../services/types";
import translations from "./services.json";

const strings: Record<string, string> = translations;
export const serviceText = (value: string) => strings[value] ?? value;

export function chineseBlocks(blocks: ServiceBlock[]): ServiceBlock[] {
  return blocks.map((block): ServiceBlock => {
    switch (block.type) {
      case "link":
        return { ...block, label: serviceText(block.label) };
      case "flow":
        return { ...block, nodes: block.nodes.map(({label, detail}) => ({
          label: serviceText(label), detail: serviceText(detail),
        })) };
      case "table":
        return { ...block, headers: block.headers.map(serviceText),
          rows: block.rows.map(row => row.map(serviceText)) };
      case "ol":
      case "ul":
        return { ...block, items: block.items.map(serviceText) };
      default:
        return { ...block, text: serviceText(block.text) };
    }
  });
}
