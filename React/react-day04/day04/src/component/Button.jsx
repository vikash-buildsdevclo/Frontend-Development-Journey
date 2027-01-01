const Button = ({ text, onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="m-2 w-fit rounded-lg bg-emerald-700 px-5 py-2 text-lg font-bold text-white transition-colors hover:bg-emerald-800 active:scale-95"
    >
      {text}
    </button>
  );
};

export default Button;