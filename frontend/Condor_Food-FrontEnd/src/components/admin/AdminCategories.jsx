import React, { useState } from 'react';

/**
 * Módulo de Gestión de Categorías
 * Cumple con el nodo "CATEGORIA" -> "NUEVA CATEGORIA" / "EDITAR CATEGORIA" (Figura 10).
 */
export default function AdminCategories({
  categories = [],
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    nombre: '',
    icono: 'bi-tag',
    descripcion: ''
  });

  const [formError, setFormError] = useState('');

  const openCreateModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData({
      nombre: '',
      icono: 'bi-tag',
      descripcion: ''
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (cat) => {
    setIsEditing(true);
    setEditingId(cat.id);
    setFormData({
      nombre: cat.nombre || '',
      icono: cat.icono || 'bi-tag',
      descripcion: cat.descripcion || ''
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.nombre.trim()) {
      setFormError('El nombre de la categoría es obligatorio.');
      return;
    }

    if (isEditing) {
      onUpdateCategory(editingId, formData);
    } else {
      onAddCategory(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id, nombre) => {
    if (window.confirm(`¿Estás seguro de eliminar la categoría "${nombre}"?`)) {
      onDeleteCategory(id);
    }
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-categories-view">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h3 className="text-light fw-bold mb-0">
            <i className="bi bi-tags text-warning me-2"></i> Gestión de Categorías
          </h3>
          <small className="text-secondary">Organiza los productos de la tienda en categorías para los clientes</small>
        </div>
        <button
          className="btn btn-condor-gold btn-sm d-flex align-items-center gap-1 shadow"
          onClick={openCreateModal}
          data-testid="btn-create-category"
        >
          <i className="bi bi-plus-circle-fill"></i>
          <span>Nueva Categoría</span>
        </button>
      </div>

      {/* Grid de Categorías */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
        {categories.map((cat) => (
          <div className="col" key={cat.id}>
            <div className="condor-card p-3 h-100 d-flex flex-column shadow">
              <div className="d-flex align-items-center gap-3 mb-2">
                <span className="p-3 bg-dark bg-opacity-50 text-warning rounded-circle">
                  <i className={`bi ${cat.icono || 'bi-tag'} fs-4`}></i>
                </span>
                <div>
                  <h5 className="text-light fw-bold mb-0">{cat.nombre}</h5>
                  <small className="text-secondary">Slug ID: {cat.id}</small>
                </div>
              </div>
              <p className="text-secondary small flex-grow-1 mb-3">
                {cat.descripcion || 'Sin descripción adicional.'}
              </p>
              <div className="d-flex justify-content-end gap-2 pt-2 border-top border-secondary">
                <button
                  className="btn btn-outline-warning btn-sm"
                  onClick={() => openEditModal(cat)}
                  data-testid={`btn-edit-category-${cat.id}`}
                >
                  <i className="bi bi-pencil-square me-1"></i> Editar
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleDelete(cat.id, cat.nombre)}
                  data-testid={`btn-delete-category-${cat.id}`}
                >
                  <i className="bi bi-trash3 me-1"></i> Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Crear / Editar Categoría */}
      {isModalOpen && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content condor-card border-warning text-light">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-warning fw-bold">
                  {isEditing ? 'Editar Categoría' : 'Nueva Categoría'}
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
                    <div className="alert alert-danger mb-3">{formError}</div>
                  )}

                  <div className="mb-3">
                    <label className="form-label text-light small fw-semibold">Nombre de la Categoría*</label>
                    <input
                      type="text"
                      className="form-control condor-input"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      placeholder="Ej: Postres Caseros"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-light small fw-semibold">Clase de Icono (Bootstrap Icons)</label>
                    <input
                      type="text"
                      className="form-control condor-input"
                      value={formData.icono}
                      onChange={(e) => setFormData({ ...formData, icono: e.target.value })}
                      placeholder="Ej: bi-egg-fried, bi-cup-straw, bi-cake2"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-light small fw-semibold">Descripción Breve</label>
                    <textarea
                      className="form-control condor-input"
                      rows="2"
                      value={formData.descripcion}
                      onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                      placeholder="Breve reseña sobre los productos incluidos..."
                    ></textarea>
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
                    className="btn btn-condor-primary fw-bold"
                  >
                    {isEditing ? 'Guardar Cambios' : 'Crear Categoría'}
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
