package com.condorfood.pedido.client;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;


@Component
public class UsuarioClient {

    @Autowired
    private RestTemplate restTemplate;

    private final String URL_USUARIO = "http://localhost:8081/usuarios/{id}";

    public Object obtenerUsuarioPorId(Long id) {
        return restTemplate.getForObject(URL_USUARIO, Object.class, id);
    }
}
