package com.condorfood.inventario.client;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class ProovedorClient {


    @Autowired
    private RestTemplate restTemplate;

    private static final String URL_PROOVEDOR = "http://localhost:8085/proovedores/{id}";

    public Object obtenerProovedorPorId(Long id) {
        return restTemplate.getForObject(URL_PROOVEDOR, Object.class, id);
    }
}
