function NavButton({ label, icon, onClick, selected }) {
    const button = (
        <button onClick={onClick}>
            <span>{label}</span>
            <img src={icon} alt="" />
        </button>
    );

    if (selected) return <div className="select-button">{button}</div>;
    return button;
}

export default NavButton
