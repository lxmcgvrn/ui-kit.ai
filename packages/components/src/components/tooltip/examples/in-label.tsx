import {
  Input,
  Label,
  TextField,
  Tooltip,
  TooltipInfoButton,
  TooltipTrigger,
} from "@ui-kit.ai/components";

export default function TooltipInLabel() {
  return (
    <TextField className="w-full max-w-sm">
      <Label>
        Package name
        <TooltipTrigger>
          <TooltipInfoButton />
          <Tooltip>Up to 214 lowercase characters</Tooltip>
        </TooltipTrigger>
      </Label>
      <Input />
    </TextField>
  );
}
