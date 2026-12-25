import {
  Cell,
  Column,
  Row,
  Table,
  TableBody,
  TableFooter,
  TableHeader,
} from "@ui-kit.ai/components";

export default function TableFooterExample() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Table aria-label="Package size">
        <TableHeader>
          <Column isRowHeader>File</Column>
          <Column alignment="end">Size</Column>
        </TableHeader>
        <TableBody>
          <Row>
            <Cell>index.js</Cell>
            <Cell alignment="end">48 kB</Cell>
          </Row>
          <Row>
            <Cell>style.css</Cell>
            <Cell alignment="end">21 kB</Cell>
          </Row>
        </TableBody>
        <TableFooter>
          <Row>
            <Cell>Total</Cell>
            <Cell alignment="end">69 kB</Cell>
          </Row>
        </TableFooter>
      </Table>
    </div>
  );
}
