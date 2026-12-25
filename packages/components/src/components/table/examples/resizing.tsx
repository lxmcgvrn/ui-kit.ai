import {
  Cell,
  Column,
  ResizableTableContainer,
  Row,
  Table,
  TableBody,
  TableHeader,
} from "@ui-kit.ai/components";

export default function TableResizing() {
  return (
    <ResizableTableContainer className="max-w-sm">
      <Table aria-label="Releases">
        <TableHeader>
          <Column allowsResizing isRowHeader minWidth={96}>
            Version
          </Column>
          <Column allowsResizing minWidth={96}>
            Date
          </Column>
          <Column minWidth={96}>Status</Column>
        </TableHeader>
        <TableBody>
          <Row>
            <Cell>0.0.16</Cell>
            <Cell>June 18, 2026</Cell>
            <Cell>Draft</Cell>
          </Row>
          <Row>
            <Cell>0.0.15</Cell>
            <Cell>May 2, 2026</Cell>
            <Cell>Published</Cell>
          </Row>
          <Row>
            <Cell>0.0.14</Cell>
            <Cell>April 9, 2026</Cell>
            <Cell>Published</Cell>
          </Row>
        </TableBody>
      </Table>
    </ResizableTableContainer>
  );
}
