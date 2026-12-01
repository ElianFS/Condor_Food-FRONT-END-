package com.condorfood.proveedor.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.condorfood.proveedor.model.Proveedor;

public interface ProveedorRepository extends JpaRepository<Proveedor, Long> {

}
