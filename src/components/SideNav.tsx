import React from "react";
import "../styles/menu.scss";
import * as Carbon from "@carbon/react";

const CarbonSideNav: React.ElementType =
  (Carbon as any).SideNav ??
  (({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <nav {...props}>{children}</nav>
  ));
const SideNavItems: React.ElementType =
  (Carbon as any).SideNavItems ??
  (({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul {...props}>{children}</ul>
  ));
const SideNavMenu: React.ElementType =
  (Carbon as any).SideNavMenu ??
  (({ children, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li {...props}>{children}</li>
  ));
const SideNavMenuItem: React.ElementType =
  (Carbon as any).SideNavMenuItem ??
  (({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...props}>{children}</a>
  ));
const SideNavLink: React.ElementType =
  (Carbon as any).SideNavLink ??
  (({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...props}>{children}</a>
  ));

const SideNav: React.FC = () => {
  return (
    <aside className="app-menu" aria-label="Main menu">
      <CarbonSideNav
        isFixedNav
        expanded={true}
        isChildOfHeader={false}
        aria-label="Side navigation"
        style={{ top: "64px", zIndex: 1 }}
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
