import React, { useState } from "react";
import {
  Button,
  DataTable,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
  Tile,
} from "@carbon/react";

const DemoShowcase: React.FC = () => {
  const [aboutOpen, setAboutOpen] = useState(false);
  const dataRows = [
    { id: "1", name: "Alice" },
    { id: "2", name: "Bob" },
  ];
  const dataHeaders = [
    { key: "id", header: "ID" },
    { key: "name", header: "Name" },
  ];

  return (
    <div className="demo-showcase" id="top">
      <h2>Carbon Components Sandbox</h2>

      <div style={{ marginBottom: 16 }} id="about">
        <Button onClick={() => setAboutOpen(true)}>Open About Modal</Button>
        <Modal
          open={aboutOpen}
          modalHeading="My React Carbon Sandbox"
          primaryButtonText="Close"
          onRequestClose={() => setAboutOpen(false)}
          onRequestSubmit={() => setAboutOpen(false)}
        >
          <p>About modal content.</p>
        </Modal>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div id="bignumber">
          <Tile>
            <h3 style={{ marginTop: 0 }}>Big Number</h3>
            <div style={{ fontSize: 32, fontWeight: 600 }}>12,345</div>
            <div style={{ color: "#6f6f6f" }}>Demo Metric</div>
          </Tile>
        </div>

        <div id="card">
          <Tile>
            <h3 style={{ marginTop: 0 }}>Card</h3>
            <p style={{ fontWeight: 600, marginBottom: 8 }}>Title</p>
            <p>Carbon React Tile used as a card for stability.</p>
            <Button>Primary</Button>
          </Tile>
        </div>

        <div id="datagrid" style={{ gridColumn: "1 / -1" }}>
          <TableContainer title="Data Grid">
            <DataTable rows={dataRows} headers={dataHeaders}>
              {({ rows, headers, getHeaderProps, getRowProps }) => (
                <Table>
                  <TableHead>
                    <TableRow>
                      {headers.map((header) => (
                        <TableHeader {...getHeaderProps({ header })}>
                          {header.header}
                        </TableHeader>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row) => (
                      <TableRow {...getRowProps({ row })}>
                        {row.cells.map((cell) => (
                          <TableCell key={cell.id}>{cell.value}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </DataTable>
          </TableContainer>
        </div>
      </div>
    </div>
  );
};

export default DemoShowcase;
