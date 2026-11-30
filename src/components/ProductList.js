import ProductItem from "./ProductItem";

function ProductList({ productos, agregarAlCarrito }) {
  return (
    <div>

      <h2>Lista de Productos</h2>

      {productos.map((producto) => (
        <ProductItem
          key={producto.id}
          producto={producto}
          agregarAlCarrito={agregarAlCarrito}
        />
      ))}

    </div>
  );
}

export default ProductList;