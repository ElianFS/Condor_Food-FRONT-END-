package com.condorfood.pedido.client;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class DeliveryClient {

    @Autowired
    private RestTemplate restTemplate;

    private final String URL_DELIVERY = "http://localhost:8083/delivery/{id}";

    public Object obtenerDeliveryPorId(Long id) {
        return restTemplate.getForObject(URL_DELIVERY, Object.class, id);
    }

}
