import React from 'react';
import '../styles/menu.scss';
import { SideNav as CarbonSideNav, SideNavMenuItem, SideNavItems, SideNavMenu, SideNavLink } from '@carbon/react';

const SideNav: React.FC = () => {
  return (
    <aside className="app-menu" aria-label="Main menu">
      <CarbonSideNav
        isFixedNav
        expanded={true}
        isChildOfHeader={false}
        aria-label="Side navigation"
        style={{ top: '64px', zIndex: 1 }}
      >
        <SideNavItems>
          <SideNavMenu title="Components">
            <SideNavMenuItem href="#about">About Modal</SideNavMenuItem>
            <SideNavMenuItem href="#bignumber">Big Number</SideNavMenuItem>
            <SideNavMenuItem href="#card">Card</SideNavMenuItem>
            <SideNavMenuItem href="#datagrid">Datagrid</SideNavMenuItem>
          </SideNavMenu>
          <SideNavLink href="#top">Home</SideNavLink>
        </SideNavItems>
      </CarbonSideNav>
    </aside>
  );
};

export default SideNav;
