import { Tag } from "@ui-kit.ai/components";

export default function WithHelper() {
  return (
    <div>
      <Topic name="Forms" />
      <Topic name="Tables" />
    </div>
  );
}

function Topic({ name }: { name: string }) {
  return <Tag>{name}</Tag>;
}
