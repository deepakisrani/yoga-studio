import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-sage-900 text-sage-50 hover:bg-sage-500 focus:ring-sage-500",
  secondary:
    "bg-sage-100 text-sage-900 hover:bg-sage-300 focus:ring-sage-300",
};

export default function Button({ children, variant = "primary", to, ...props }) {
  const className = `inline-block px-6 py-3 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${variants[variant]}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}
