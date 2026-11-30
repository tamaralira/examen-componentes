function Cart({ carrito }) {
  return (
    <div>
      <h2>
        Productos en carrito: {carrito.length}
      </h2>
    </div>
  );
}

export default Cart;