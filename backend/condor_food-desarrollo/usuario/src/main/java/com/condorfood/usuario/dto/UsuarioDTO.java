package com.condorfood.usuario.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class UsuarioDTO {

    private Long id;
    private String run;
    private String nombre;
    private String apellido;
    private String correo;
    private String telefono;
    private String direccion;
    private String password;
    private String rol;    
    private String estado;

}
