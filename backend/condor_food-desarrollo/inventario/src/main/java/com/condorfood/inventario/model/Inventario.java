package com.condorfood.inventario.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "inventario")
@Data
public class Inventario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre_producto")
    private String nombreProducto;

    private String descripcion;
    private Double precio;

    private String categoria;
    private Long prooveedorId;

    private Integer stock;

    @Column(name = "stock_minimo")
    private Integer stockMinimo;

    private String imagen;
}
