package com.condorfood.pedido.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.condorfood.pedido.model.Pedido;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {

}