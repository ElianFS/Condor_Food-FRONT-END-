package com.condorfood.pagos.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.condorfood.pagos.model.Pago;
@Repository

public interface PagoRepository extends JpaRepository<Pago, Long> {
    
}