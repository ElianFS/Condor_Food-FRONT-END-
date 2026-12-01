package com.condorfood.delivery.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.condorfood.delivery.model.Delivery;

public interface DeliveryRepository extends JpaRepository<Delivery, Long> {

}
