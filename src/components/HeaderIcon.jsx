function HeaderIcon({ icon, label, count, onClick }) {
  return (
    <button className="header-icon" type="button" onClick={onClick}>
      <span className="icon-wrap">
        <span className="icon-symbol">{icon}</span>
        {count !== undefined && <span className="counter">{count}</span>}
      </span>
      <span>{label}</span>
    </button>
  );
}

export default HeaderIcon;
