import { useHistory, useLocation } from 'react-router-dom';
import NavButton from './NavButton';
import { navItems, defaultNavIcon } from './navItems';

// Pages that should not show the side menu.
const HIDDEN_ON = ['/', '/about-me'];

function LeftNav() {
    const history = useHistory();
    const { pathname } = useLocation();
    const active = navItems.find((item) => pathname.startsWith(item.path));

    // Exact match, so '/' hides the menu only on Home.
    if (HIDDEN_ON.includes(pathname.replace(/\/+$/, '') || '/')) return null;

    return (
        <div className="left-container">
            <div className="home-buttons">
                <img style={{ width: '120px', alignSelf: 'center' }} src={active ? active.icon : defaultNavIcon} alt="" />
                {navItems.map(({ label, path, icon }) => (
                    <NavButton
                        key={path}
                        label={label}
                        icon={icon}
                        selected={active?.path === path}
                        onClick={() => history.push(path)}
                    />
                ))}
            </div>
        </div>
    );
}

export default LeftNav
