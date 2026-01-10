import "./Logo.css";

const Logo = () => {
  return (
    <div className="logo-container">
      <svg
        width="180"
        height="42"
        viewBox="0 0 360 84"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-icon"
      >
        <rect className="logo-bg" width="360" height="84" rx="18" />

        <text
          x="50%"
          y="52%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="logo-text"
        >
          Wellington Lima
        </text>

        {/* Linha animada */}
        <line
          className="logo-line"
          x1="40"
          y1="68"
          x2="320"
          y2="68"
        />
      </svg>
    </div>
  );
};

export default Logo;