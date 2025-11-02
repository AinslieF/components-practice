function Button({ text, onClick }) {
  return (
    <button className="cute-button" onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;
