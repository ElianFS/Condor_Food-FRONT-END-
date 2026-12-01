import React from 'react';

/**
 * Modal / Vista de Carrito de Compras
 * Fiel a la propuesta visual de la Figura 5 del PDF
 */
export default function CartModal({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  testId = 'cart-modal'
}) {
  if (!isOpen) return null;

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + (item.precio || 0) * (item.cantidad || 1),
    0
  );

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1055 }}
      data-testid={testId}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content simple-card border-0">
          {/* Header */}
          <div className="modal-header border-bottom py-3 border-secondary">
            <h5 className="modal-title fw-bold text-white d-flex align-items-center gap-2">
              <i className="bi bi-cart3 text-warning"></i> Carrito de Compras
            </h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Cerrar"
              onClick={onClose}
              data-testid="close-cart-btn"
            ></button>
          </div>

          {/* Cuerpo */}
          <div className="modal-body p-3 p-md-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-cart-x fs-1 text-warning mb-2 d-block"></i>
                <h5 className="text-white fw-bold">Tu carrito está actualmente vacío</h5>
                <p className="text-secondary small">
                  Revisa el menú y añade tus platillos o combos preferidos.
                </p>
                <button className="btn btn-outline-warning btn-sm mt-2 text-warning" onClick={onClose} style={{ borderColor: '#d4af37' }}>
                  Explorar Menú
                </button>
              </div>
            ) : (
              <div>
                <div className="table-responsive">
                  <table className="table simple-table align-middle" data-testid="cart-table">
                    <thead>
                      <tr>
                        <th style={{ width: '60px' }}>Imagen</th>
                        <th>Nombre</th>
                        <th className="text-center">Precio</th>
                        <th className="text-center" style={{ width: '120px' }}>Cantidad</th>
                        <th className="text-end">Subtotal</th>
                        <th className="text-center" style={{ width: '80px' }}>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => {
                        const itemSubtotal = (item.precio || 0) * (item.cantidad || 1);
                        return (
                          <tr key={item.id || item.productoId} data-testid="cart-item-row">
                            {/* Imagen real del producto */}
                            <td>
                              <img
                                src={item.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop&q=80'}
                                alt={item.nombre}
                                className="rounded object-fit-cover shadow-sm"
                                style={{ width: '46px', height: '46px', backgroundColor: '#050a1e' }}
                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200'; }}
                              />
                            </td>
                            <td>
                              <div className="fw-semibold text-white">{item.nombre}</div>
                              {item.nota && (
                                <div className="text-warning small fst-italic">
                                  Nota: {item.nota}
                                </div>
                              )}
                            </td>
                            <td className="text-center text-nowrap text-secondary">
                              ${(item.precio || 0).toLocaleString('es-CL')}
                            </td>
                            <td>
                              <div className="input-group input-group-sm">
                                <button
                                  className="btn btn-outline-secondary"
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, (item.cantidad || 1) - 1)}
                                  data-testid="decrease-qty-btn"
                                >
                                  -
                                </button>
                                <span className="input-group-text bg-dark text-white border-secondary px-2 fw-bold">
                                  {item.cantidad || 1}
                                </span>
                                <button
                                  className="btn btn-outline-secondary"
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, (item.cantidad || 1) + 1)}
                                  data-testid="increase-qty-btn"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                            <td className="text-end fw-bold text-warning text-nowrap">
                              ${itemSubtotal.toLocaleString('es-CL')}
                            </td>
                            <td className="text-center">
                              <button
                                className="btn btn-danger btn-sm py-1 px-2"
                                title="Eliminar producto"
                                onClick={() => onRemoveItem(item.id)}
                                data-testid="remove-item-btn"
                              >
                                Eliminar
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Resumen Total estilo Figura 5 */}
                <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top border-secondary">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={onClearCart}
                    data-testid="clear-cart-btn"
                  >
                    Vaciar Carrito
                  </button>
                  <div className="text-end">
                    <span className="text-secondary small me-2">Total a Pagar:</span>
                    <span className="fs-4 fw-bold text-warning" data-testid="cart-total-amount">
                      ${totalAmount.toLocaleString('es-CL')}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="modal-footer border-top py-2 d-flex justify-content-between">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={onClose}
            >
              Continuar Comprando
            </button>
            {cartItems.length > 0 && (
              <button
                type="button"
                className="btn btn-success btn-sm px-4 fw-bold"
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                data-testid="proceed-checkout-btn"
              >
                Comprar ahora <i className="bi bi-arrow-right ms-1"></i>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
