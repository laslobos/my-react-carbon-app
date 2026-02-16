import React from "react";
import * as Carbon from "@carbon/react";

const CarbonHeader: React.ElementType =
  (Carbon as any).Header ??
  (({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <header {...props}>{children}</header>
  ));
const HeaderName: React.ElementType =
  (Carbon as any).HeaderName ??
  (({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...props}>{children}</a>
  ));
const HeaderNavigation: React.ElementType =
  (Carbon as any).HeaderNavigation ??
  (({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <nav {...props}>{children}</nav>
  ));
const HeaderMenuItem: React.ElementType =
  (Carbon as any).HeaderMenuItem ??
  (({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...props}>{children}</a>
  ));

const Header: React.FC = () => {
  return (
    <CarbonHeader aria-label="Header">
      <HeaderName href="#" prefix="My App">
        Brand
      </HeaderName>
      <HeaderNavigation>
        <HeaderMenuItem href="#">Home</HeaderMenuItem>
        <HeaderMenuItem href="#">About</HeaderMenuItem>
        <HeaderMenuItem href="#">Contact</HeaderMenuItem>
      </HeaderNavigation>
    </CarbonHeader>
  );
};

export default Header;
