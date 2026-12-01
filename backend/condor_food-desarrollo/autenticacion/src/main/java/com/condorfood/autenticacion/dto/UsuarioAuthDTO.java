package com.condorfood.autenticacion.dto;

import lombok.Data;

@Data
public class UsuarioAuthDTO {

    private String username;
    private String password;
    private String rol;

}
