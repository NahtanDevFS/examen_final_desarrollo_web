interface Producto {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
  categoria: string;
}

class Inventario {
  private productos: Producto[] = [];

  private proximoId: number = 1;

  constructor() {
    console.log("Sistema de Inventario Inicializado");
  }
  public agregarProducto(nuevo: Omit<Producto, "id">): Producto {
    const productoConId: Producto = {
      id: this.proximoId,
      ...nuevo,
    };

    this.productos.push(productoConId);
    this.proximoId++;

    console.log(
      `Producto agregado: ${productoConId.nombre} (ID: ${productoConId.id})`
    );
    this.mostrarInventario();
    return productoConId;
  }

  public eliminarProducto(id: number): boolean {
    const index = this.productos.findIndex((p) => p.id === id);

    if (index !== -1) {
      const [eliminado] = this.productos.splice(index, 1);
      console.log(
        `Producto eliminado: ${eliminado.nombre} (ID: ${eliminado.id})`
      );
      this.mostrarInventario();
      return true;
    }

    console.warn(`No se encontró producto con ID: ${id} para eliminar.`);
    return false;
  }

  public actualizarCantidad(id: number, nuevaCantidad: number): boolean {
    const producto = this.productos.find((p) => p.id === id);

    if (producto) {
      producto.cantidad = nuevaCantidad;
      console.log(
        `Cantidad actualizada: ${producto.nombre} (ID: ${id}) - Nueva cantidad: ${nuevaCantidad}`
      );
      this.mostrarInventario();
      return true;
    }

    console.warn(`No se encontró producto con ID: ${id} para actualizar.`);
    return false;
  }

  public mostrarInventario() {
    console.log("Inventario Actual");
    if (this.productos.length === 0) {
      console.log("El inventario está vacío.");
      return;
    }
    console.table(this.productos);
  }
}
