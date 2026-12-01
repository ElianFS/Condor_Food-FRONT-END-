import React, { useState } from 'react';

/**
 * Módulo de Gestión de Productos (CRUD Completo y Vista Vendedor)
 * Cumple con los requerimientos de la Evaluación 3:
 * - Administrador: Acceso total (Nuevo, Editar, Eliminar, Stock Crítico).
 * - Vendedor: Puede visualizar la lista de los productos y el detalle (los demás accesos no deben aparecer).
 */
export default function AdminProducts({
  products = [],
  categories = [],
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onNavigateToCritical,
  currentUserRole = 'ADMIN'
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [viewDetailProduct, setViewDetailProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isVendedor = (currentUserRole || '').toUpperCase() === 'VENDEDOR';

  // Form State
  const [formData, setFormData] = useState({
    nombre: '',
    categoria: 'hamburguesas',
    precio: 5000,
    precioOriginal: 5000,
    enOferta: false,
    descuento: 0,
    stock: 20,
    stockMinimo: 5,
    descripcion: '',
    tiempoPreparacion: '15 min',
    imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'
  });

  const [formError, setFormError] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCategory === 'ALL' || p.categoria === selectedCategory;
    const matchesSearch = p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const openCreateModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData({
      nombre: '',
      categoria: categories[0]?.id || 'hamburguesas',
      precio: 5000,
      precioOriginal: 5000,
      enOferta: false,
      descuento: 0,
      stock: 20,
      stockMinimo: 5,
      descripcion: '',
      tiempoPreparacion: '15 min',
      imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setIsEditing(true);
    setEditingId(product.id);
    setFormData({
      nombre: product.nombre || '',
      categoria: product.categoria || 'hamburguesas',
      precio: product.precio || 0,
      precioOriginal: product.precioOriginal || product.precio || 0,
      enOferta: Boolean(product.enOferta),
      descuento: product.descuento || 0,
      stock: product.stock || 0,
      stockMinimo: product.stockMinimo || 5,
      descripcion: product.descripcion || '',
      tiempoPreparacion: product.tiempoPreparacion || '15 min',
      imagen: product.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.nombre.trim()) {
      setFormError('El nombre del producto es obligatorio.');
      return;
    }
    if (Number(formData.precio) <= 0) {
      setFormError('El precio debe ser un número mayor a cero.');
      return;
    }

    setIsSubmitting(true);
    try {
      const saved = isEditing
        ? await onUpdateProduct(editingId, formData)
        : await onAddProduct(formData);
      if (!saved) {
        setFormError('No se pudo guardar el producto. Revisa la conexión con el backend.');
        return;
      }
      setIsModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, nombre) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar permanentemente "${nombre}"?`)) {
      const deleted = await onDeleteProduct(id);
      if (!deleted) window.alert('No se pudo eliminar el producto. Revisa el aviso de conexión.');
    }
  };

  const criticalCount = products.filter(p => p.stock <= (p.stockMinimo || 5)).length;

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-products-view">
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h3 className="text-light fw-bold mb-0">
              <i className="bi bi-box-seam text-warning me-2"></i>
              {isVendedor ? 'Catálogo de Productos (Vista Vendedor)' : 'Gestión de Productos (CRUD)'}
            </h3>
            {isVendedor ? (
              <span className="badge bg-info text-dark">Vista Solo Lectura y Detalle</span>
            ) : (
              <span className="badge bg-warning text-dark">Acceso Total Admin</span>
            )}
          </div>
          <small className="text-secondary">
            {isVendedor
              ? 'Consulta la lista oficial de platillos, precios, stock disponible y especificaciones técnicas'
              : 'Crea, edita, elimina y controla el inventario de la tienda en Spring Boot'}
          </small>
        </div>

        {/* Botones de acción (Ocultos para vendedor) */}
        {!isVendedor && (
          <div className="d-flex gap-2">
            {criticalCount > 0 && (
              <button
                className="btn btn-danger btn-sm d-flex align-items-center gap-1 shadow"
                onClick={onNavigateToCritical}
              >
                <i className="bi bi-exclamation-triangle-fill"></i>
                <span>Productos Críticos ({criticalCount})</span>
              </button>
            )}
            <button
              className="btn btn-warning text-dark fw-bold btn-sm d-flex align-items-center gap-1 shadow"
              onClick={openCreateModal}
              data-testid="btn-create-product"
            >
              <i className="bi bi-plus-circle-fill"></i>
              <span>Nuevo Producto</span>
            </button>
          </div>
        )}
      </div>

      {/* Barra de Filtros y Búsqueda */}
      <div className="condor-card p-3 mb-4 shadow">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-dark text-warning border-secondary">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control condor-input"
                placeholder="Buscar por nombre o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <select
              className="form-select form-select-sm condor-input"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="ALL">Todas las Categorías ({products.length})</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tabla de Productos */}
      <div className="condor-card p-0 shadow overflow-hidden">
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead className="table-secondary text-dark text-uppercase small">
              <tr>
                <th style={{ width: '60px' }}>Foto</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th className="text-end">Precio</th>
                <th className="text-center">Stock</th>
                <th className="text-center">Oferta</th>
                <th className="text-center" style={{ width: '130px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-secondary">
                    <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                    No se encontraron productos coincidentes
                  </td>
                </tr>
              ) : (
                filteredProducts.map(p => {
                  const isCrit = p.stock <= (p.stockMinimo || 5);
                  return (
                    <tr key={p.id} data-testid={`admin-product-row-${p.id}`}>
                      <td>
                        <img
                          src={p.imagen}
                          alt={p.nombre}
                          style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '6px' }}
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'; }}
                        />
                      </td>
                      <td>
                        <div className="fw-bold text-light">{p.nombre}</div>
                        <small className="text-secondary d-block text-truncate" style={{ maxWidth: '280px' }}>
                          {p.descripcion}
                        </small>
                      </td>
                      <td>
                        <span className="badge bg-secondary text-capitalize">{p.categoria}</span>
                      </td>
                      <td className="text-end fw-bold text-warning">
                        ${(p.precio || 0).toLocaleString('es-CL')}
                      </td>
                      <td className="text-center">
                        <span className={`badge ${isCrit ? 'bg-danger' : 'bg-success'}`}>
                          {p.stock} un.
                        </span>
                      </td>
                      <td className="text-center">
                        {p.enOferta ? (
                          <span className="badge bg-danger">-{p.descuento}%</span>
                        ) : (
                          <span className="text-secondary small">—</span>
                        )}
                      </td>
                      <td className="text-center">
                        {isVendedor ? (
                          <button
                            type="button"
                            className="btn btn-outline-info btn-sm"
                            title="Visualizar detalle del producto"
                            onClick={() => setViewDetailProduct(p)}
                          >
                            <i className="bi bi-eye me-1"></i>Detalle
                          </button>
                        ) : (
                          <div className="btn-group btn-group-sm">
                            <button
                              type="button"
                              className="btn btn-outline-info"
                              title="Visualizar Detalle"
                              onClick={() => setViewDetailProduct(p)}
                            >
                              <i className="bi bi-eye"></i>
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-warning"
                              title="Editar Producto"
                              onClick={() => openEditModal(p)}
                              data-testid={`btn-edit-product-${p.id}`}
                            >
                              <i className="bi bi-pencil-square"></i>
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-danger"
                              title="Eliminar Producto"
                              onClick={() => handleDelete(p.id, p.nombre)}
                              data-testid={`btn-delete-product-${p.id}`}
                            >
                              <i className="bi bi-trash3"></i>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Visualizar Detalle del Producto (Para Vendedor y Admin) */}
      {viewDetailProduct && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content condor-card border-info text-light shadow-lg">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-info fw-bold">
                  <i className="bi bi-info-circle me-2"></i>Detalle del Producto #{viewDetailProduct.id}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setViewDetailProduct(null)}></button>
              </div>
              <div className="modal-body">
                <div className="text-center mb-3">
                  <img
                    src={viewDetailProduct.imagen}
                    alt={viewDetailProduct.nombre}
                    className="img-fluid rounded"
                    style={{ maxHeight: '200px', objectFit: 'cover' }}
                  />
                </div>
                <h4 className="fw-bold text-light mb-1">{viewDetailProduct.nombre}</h4>
                <div className="d-flex gap-2 mb-3">
                  <span className="badge bg-secondary text-capitalize">{viewDetailProduct.categoria}</span>
                  <span className="badge bg-warning text-dark">${(viewDetailProduct.precio || 0).toLocaleString('es-CL')} CLP</span>
                  <span className="badge bg-success">Stock: {viewDetailProduct.stock} unidades</span>
                </div>
                <p className="text-secondary small mb-3">{viewDetailProduct.descripcion}</p>
                <div className="p-3 bg-dark rounded border border-secondary small">
                  <div><strong>Tiempo estimado:</strong> {viewDetailProduct.tiempoPreparacion || '15 min'}</div>
                  <div><strong>Umbral crítico de stock:</strong> {viewDetailProduct.stockMinimo || 5} unidades</div>
                  <div><strong>Estado oferta:</strong> {viewDetailProduct.enOferta ? `Sí (-${viewDetailProduct.descuento}%)` : 'Precio normal'}</div>
                </div>
              </div>
              <div className="modal-footer border-secondary">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setViewDetailProduct(null)}>
                  Cerrar Detalle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Crear / Editar Producto (Solo Administrador) */}
      {!isVendedor && isModalOpen && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content condor-card border-warning text-light">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-warning fw-bold">
                  {isEditing ? (
                    <span><i className="bi bi-pencil-square me-2"></i> Editar Producto #{editingId}</span>
                  ) : (
                    <span><i className="bi bi-plus-circle me-2"></i> Crear Nuevo Producto</span>
                  )}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setIsModalOpen(false)}
                ></button>
              </div>

              <form onSubmit={handleFormSubmit}>
                <div className="modal-body">
                  {formError && (
                    <div className="alert alert-danger py-2 small mb-3">
                      <i className="bi bi-exclamation-triangle me-1"></i> {formError}
                    </div>
                  )}

                  <div className="row g-3">
                    <div className="col-12 col-md-8">
                      <label className="form-label text-light small fw-semibold">Nombre del Producto *</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        placeholder="Ej: Hamburguesa Cóndor Especial"
                        required
                      />
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label text-light small fw-semibold">Categoría *</label>
                      <select
                        className="form-select condor-input"
                        value={formData.categoria}
                        onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                      >
                        {categories.map(c => (
                          <option key={c.id} value={c.id}>{c.nombre}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-12 col-md-4">
                      <label className="form-label text-light small fw-semibold">Precio (CLP) *</label>
                      <input
                        type="number"
                        className="form-control condor-input"
                        value={formData.precio}
                        onChange={(e) => setFormData({ ...formData, precio: Number(e.target.value) })}
                        min="100"
                        step="100"
                        required
                      />
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label text-light small fw-semibold">Stock Actual *</label>
                      <input
                        type="number"
                        className="form-control condor-input"
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                        min="0"
                        required
                      />
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label text-light small fw-semibold">Stock Mínimo Crítico *</label>
                      <input
                        type="number"
                        className="form-control condor-input"
                        value={formData.stockMinimo}
                        onChange={(e) => setFormData({ ...formData, stockMinimo: Number(e.target.value) })}
                        min="1"
                        required
                      />
                    </div>

                    <div className="col-12 col-md-4">
                      <div className="form-check form-switch mt-4">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="checkOferta"
                          checked={formData.enOferta}
                          onChange={(e) => setFormData({ ...formData, enOferta: e.target.checked })}
                        />
                        <label className="form-check-label text-light small fw-semibold" htmlFor="checkOferta">
                          ¿En Oferta?
                        </label>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label text-light small fw-semibold">% de Descuento</label>
                      <input
                        type="number"
                        className="form-control condor-input"
                        value={formData.descuento}
                        onChange={(e) => setFormData({ ...formData, descuento: Number(e.target.value) })}
                        min="0"
                        max="90"
                        disabled={!formData.enOferta}
                      />
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label text-light small fw-semibold">Tiempo Estimado</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.tiempoPreparacion}
                        onChange={(e) => setFormData({ ...formData, tiempoPreparacion: e.target.value })}
                        placeholder="Ej: 15-20 min"
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">URL de la Imagen</label>
                      <input
                        type="url"
                        className="form-control condor-input"
                        value={formData.imagen}
                        onChange={(e) => setFormData({ ...formData, imagen: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">Descripción del Producto</label>
                      <textarea
                        className="form-control condor-input"
                        rows="3"
                        value={formData.descripcion}
                        onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                        placeholder="Detalle ingredientes, preparación y sabor..."
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-secondary">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-warning text-dark fw-bold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Guardando...' : (isEditing ? 'Guardar Cambios' : 'Crear Producto')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
