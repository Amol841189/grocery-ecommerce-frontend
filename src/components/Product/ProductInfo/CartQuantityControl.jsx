import "./CartQuantityControl.css";

export default function CartQuantityControl({
  quantity,
  updating,
  onAdd,
  onIncrease,
  onDecrease,
}) {
  if (quantity === 0) {
    return (
      <button
        type="button"
        className="add-button"
        onClick={onAdd}
        disabled={updating}
      >
        {updating ? "..." : "ADD"}
      </button>
    );
  }

  return (
    <div className={`quantity-control ${updating ? "updating" : ""}`}>
      <button
        type="button"
        onClick={onDecrease}
        disabled={updating}
      >
        −
      </button>

      <span>{quantity}</span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={updating}
      >
        +
      </button>
    </div>
  );
}