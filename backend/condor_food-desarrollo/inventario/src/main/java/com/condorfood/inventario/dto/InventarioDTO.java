package com.condorfood.inventario.dto;

import lombok.Data;

@Data
public class InventarioDTO {

    private String nombreProducto;
    private String descripcion;
    private Double precio;
    private String categoria;
    private Long prooveedorId;
    private Integer stock;
    private Integer stockMinimo;
    private String imagen;

}
