function Stars({ count }) {
  return (
    <span className="stars" aria-label={`${count} yulduz`}>
      {"*****".split("").map((symbol, index) => (
        <span key={index} className={index < count ? "filled" : ""}>
          {symbol}
        </span>
      ))}
    </span>
  );
}

export default Stars;
