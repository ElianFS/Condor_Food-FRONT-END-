import React from 'react';

/**
 * Vista de Listado de Blogs
 * Cumple con el flujo de la Figura 3: Tienda -> Blogs -> Detalle Blog #1 / Detalle Blog #2
 */
export default function BlogPage({ blogs = [], onSelectBlog }) {
  return (
    <div className="container py-4" data-testid="blog-page">
      <div className="text-center mb-5">
        <span className="badge bg-warning text-dark text-uppercase px-3 py-1 fw-bold mb-2">
          Comunidad Cóndor
        </span>
        <h2 className="text-light fw-bold">Blog & Novedades Gastronómicas</h2>
        <p className="text-secondary max-w-700 mx-auto">
          Consejos culinarios, recetas, sustentabilidad y los secretos detrás de nuestras preparaciones.
        </p>
      </div>

      <div className="row g-4">
        {blogs.map((blog) => (
          <div className="col-12 col-md-4" key={blog.id}>
            <div className="condor-card h-100 d-flex flex-column shadow">
              <img
                src={blog.imagen}
                alt={blog.titulo}
                className="w-100 object-fit-cover rounded-top"
                style={{ height: '200px' }}
              />
              <div className="p-4 d-flex flex-column flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-2 small text-secondary">
                  <span className="badge bg-secondary">{blog.categoria}</span>
                  <span><i className="bi bi-clock me-1"></i>{blog.tiempoLectura}</span>
                </div>
                <h5
                  className="text-light fw-bold mb-2 cursor-pointer"
                  onClick={() => onSelectBlog(blog.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {blog.titulo}
                </h5>
                <p className="text-secondary small flex-grow-1">
                  {blog.resumen}
                </p>
                <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top border-secondary">
                  <small className="text-muted">{blog.fecha}</small>
                  <button
                    className="btn btn-outline-warning btn-sm"
                    onClick={() => onSelectBlog(blog.id)}
                    data-testid={`read-blog-${blog.id}`}
                  >
                    Leer Artículo <i className="bi bi-arrow-right ms-1"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
