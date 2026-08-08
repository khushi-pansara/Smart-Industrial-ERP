function Button({ children, type = "button", disabled = false }) {
  return (
    <button
      type={type}
      disabled={disabled}
      className="button"
    >
      {children}
    </button>
  );
}

export default Button;