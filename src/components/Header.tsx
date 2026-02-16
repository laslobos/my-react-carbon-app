import React from 'react';
import { Header as CarbonHeader, HeaderName, HeaderNavigation, HeaderMenuItem } from '@carbon/react';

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