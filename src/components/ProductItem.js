function ProductItem({ producto, agregarAlCarrito }) {
  return (
    <div>
      <h3>{producto.nombre}</h3>

      <button
        onClick={() => agregarAlCarrito(producto)}
      >
        Agregar
      </button>

      <hr />
    </div>
  );
}

export default ProductItem;
