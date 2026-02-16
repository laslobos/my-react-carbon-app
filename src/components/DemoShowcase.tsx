import { ExpressiveCard } from '@carbon/ibm-products';
import React, { useState, Suspense } from 'react';

const LazyAboutModal = React.lazy(() =>
  import('@carbon/ibm-products').then((mod: any) => ({ default: mod.AboutModal ?? (() => <div>AboutModal not available</div>) }))
);

const LazyButton = React.lazy(() =>
  import('@carbon/react').then((mod: any) => ({ default: mod.Button ?? ((props: any) => <button {...props}>{props.children}</button>) }))
);

const LazyProductiveCard = React.lazy(() =>
  import('@carbon/ibm-products').then((mod: any) => ({ default: mod.ProductiveCard ?? mod.ExpressiveCard ?? ((props: any) => <div className="card" {...props} />) }))
);

const LazyBigNumber = React.lazy(() =>
  import('@carbon/ibm-products').then((mod: any) => ({ default: mod.previewCandidate__BigNumber ?? (() => <div>BigNumber not available</div>) }))
);

const LazyDatagrid = React.lazy(() =>
  import('@carbon/ibm-products').then((mod: any) => ({ default: mod.Datagrid ?? (() => <div>Datagrid not available</div>) }))
);

const DemoShowcase: React.FC = () => {
  const [aboutOpen, setAboutOpen] = useState(false);

  const About: any = LazyAboutModal as any;
  const ButtonComp: any = LazyButton as any;
  const CardComp: any = LazyProductiveCard as any;
  const BigNumberComp: any = LazyBigNumber as any;
  const DatagridComp: any = LazyDatagrid as any;

  return (
    <div className="demo-showcase" id="top">
      <h2>Carbon Components Sandbox</h2>

      <div style={{ marginBottom: 16 }} id="about">
        <Suspense fallback={<div>Loading Button...</div>}>
          <ButtonComp onClick={() => setAboutOpen(true)}>Open About Modal</ButtonComp>
        </Suspense>

        <Suspense fallback={<div>Loading About...</div>}>
          {aboutOpen && (
            <About open={aboutOpen} onClose={() => setAboutOpen(false)} productName="My React Carbon Sandbox" />
          )}
        </Suspense>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div id="bignumber">
          <div className="demo-card" style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
            <h3 style={{ marginTop: 0 }}>Big Number</h3>
            <Suspense fallback={<div>Loading BigNumber...</div>}>
              <BigNumberComp value={12345} label="Demo Metric" />
            </Suspense>
          </div>
        </div>

        <div id="card">
          {/* <div className="demo-card" style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
            <h3 style={{ marginTop: 0 }}>Card</h3>
            <p>This shows ProductiveCard / ExpressiveCard from ibm-products (using a simple fallback wrapper for visibility).</p>
          </div> */}

<ExpressiveCard
  label="Label"
  primaryButtonText="Primary"
  decorator="https://via.placeholder.com/150"
  title="Title">
  <p>
    expressive card body content block. description inviting the user to take action on the card.
  </p>
</ExpressiveCard>
          
        </div>

        <div id="datagrid" style={{ gridColumn: '1 / -1' }}>
          <div className="demo-card" style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
            <h3 style={{ marginTop: 0 }}>Data Grid</h3>
            <Suspense fallback={<div>Loading Datagrid...</div>}>
              <DatagridComp data={[{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]} columns={[{ key: 'id', header: 'ID' }, { key: 'name', header: 'Name' }]} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoShowcase;
