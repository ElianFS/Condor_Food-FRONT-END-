package com.condorfood.pedido.client;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class PagoClient {

    @Autowired
    private RestTemplate restTemplate;

    private final String URL_PAGO = "http://localhost:8082/pagos/{id}";

    public Object obtenerPagoPorId(Long id) {
        return restTemplate.getForObject(URL_PAGO, Object.class, id);
    }

}
