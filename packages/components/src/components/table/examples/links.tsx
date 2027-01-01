import {
  Cell,
  Column,
  Row,
  Table,
  TableBody,
  TableHeader,
} from "@ui-kit.ai/components";

export default function TableLinks() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Table aria-label="Built with">
        <TableHeader>
          <Column isRowHeader>Project</Column>
          <Column>Used for</Column>
          <Column>License</Column>
        </TableHeader>
        <TableBody>
          <Row href="https://react-aria.adobe.com" target="_blank">
            <Cell>React Aria</Cell>
            <Cell>Behavior</Cell>
            <Cell>Apache 2.0</Cell>
          </Row>
          <Row href="https://tailwindcss.com" target="_blank">
            <Cell>Tailwind CSS</Cell>
            <Cell>Styles</Cell>
            <Cell>MIT</Cell>
          </Row>
          <Row href="https://tabler.io/icons" target="_blank">
            <Cell>Tabler Icons</Cell>
            <Cell>Icons</Cell>
            <Cell>MIT</Cell>
          </Row>
        </TableBody>
      </Table>
    </div>
  );
}
