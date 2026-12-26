import { Link, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

export default function TooltipLink() {
  return (
    <TooltipTrigger>
      <Link href="https://react-aria.adobe.com/Tooltip">React Aria</Link>
      <Tooltip>react-aria.adobe.com</Tooltip>
    </TooltipTrigger>
  );
}
