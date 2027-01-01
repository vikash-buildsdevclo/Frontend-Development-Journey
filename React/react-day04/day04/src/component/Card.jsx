
const Card = ({ name }) => {
  return (
    <button
      type="button"
      className="h-20 w-40 rounded-2xl border-2 border-red-500 bg-white px-5 py-3 text-2xl font-semibold text-red-600 transition-colors duration-200 active:scale-95"
    >
      {name}
    </button>
  );
};

export default Card;
