import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { navItems } from './navItems';
import './TopNav.css';

function ActivitiesMenu() {
    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);
    const { pathname } = useLocation();
    const isActive = navItems.some((item) => pathname.startsWith(item.path));

    // Close when the page changes.
    useEffect(() => setOpen(false), [pathname]);

    // Close on outside click or Escape.
    useEffect(() => {
        if (!open) return;
        const onClick = (event) => {
            if (!menuRef.current?.contains(event.target)) setOpen(false);
        };
        const onKey = (event) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('mousedown', onClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onClick);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <div className="topnav-menu" ref={menuRef}>
            <button
                type="button"
                className={`topnav-trigger${isActive ? ' active' : ''}`}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
            >
                Activities <ChevronDown size={14} aria-hidden="true" className={open ? 'topnav-chevron open' : 'topnav-chevron'} />
            </button>
            {open && (
                <div className="topnav-dropdown">
                    {navItems.map(({ label, path, icon }) => (
                        <NavLink key={path} to={path} className="topnav-item">
                            <img src={icon} alt="" />
                            {label}
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
}

function TopNav() {
    return (
        <nav className="nav-bar">
            <NavLink exact to="/">Home</NavLink>
            <ActivitiesMenu />
            <p>Calendar</p>
            <NavLink to="/about-me">About Me</NavLink>
            <p>GitHub</p>
            <a href="https://www.youtube.com/shorts/t6PvC-IUiqw" target="_blank" rel="noopener noreferrer">Youtube</a>
        </nav>
    );
}

export default TopNav
