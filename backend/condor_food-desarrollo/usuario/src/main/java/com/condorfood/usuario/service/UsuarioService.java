package com.condorfood.usuario.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.condorfood.usuario.dto.UsuarioDTO;
import com.condorfood.usuario.model.Estado;
import com.condorfood.usuario.model.Usuario;
import com.condorfood.usuario.repository.UsuarioRepository;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Usuario crearUsuario(UsuarioDTO dto){
      if(usuarioRepository.existsByCorreo(dto.getCorreo())){
          throw new RuntimeException("El correo ya existe");
      }
      if(usuarioRepository.existsByRun(dto.getRun())){
          throw new RuntimeException("El RUN ya existe");
      }

      Usuario usuario = new Usuario();
      usuario.setRun(dto.getRun());
      usuario.setNombre(dto.getNombre());
      usuario.setApellido(dto.getApellido());
      usuario.setCorreo(dto.getCorreo());
      usuario.setTelefono(dto.getTelefono());
      usuario.setDireccion(dto.getDireccion());
      usuario.setPassword(dto.getPassword());
      usuario.setRol(dto.getRol());

      usuario.setEstado(Estado.ACTIVO);

      usuario.setFechaRegistro(LocalDateTime.now());

      return usuarioRepository.save(usuario);
    }         

    public List<Usuario> listarUsuarios(){
        return usuarioRepository.findAll();
    }

    public Usuario buscarUsuario(Long id){
        return usuarioRepository.findById(id).orElse(null);
    }

    public Usuario buscarPorCorreo(String correo){
        return usuarioRepository.findByCorreo(correo).orElse(null);
    }

    public String eliminarUsuario(Long id){
        Usuario usuario = usuarioRepository.findById(id).orElse(null);
        if(usuario == null){
            throw new RuntimeException("Usuario no encontrado");
        }
        usuarioRepository.delete(usuario);
        return "Usuario eliminado con éxito";
    }
    
    public Usuario actualizarUsuario(Long id, UsuarioDTO dto){
        Usuario usuario = usuarioRepository.findById(id).orElse(null);
        if(usuario == null){
            throw new RuntimeException("Usuario no encontrado");
        }

        if(!usuario.getCorreo().equals(dto.getCorreo()) && usuarioRepository.existsByCorreo(dto.getCorreo())){
            throw new RuntimeException("El correo ya existe");
        }
        if(!usuario.getRun().equals(dto.getRun()) && usuarioRepository.existsByRun(dto.getRun())){
            throw new RuntimeException("El RUN ya existe");
        }

        usuario.setRun(dto.getRun());
        usuario.setNombre(dto.getNombre());
        usuario.setApellido(dto.getApellido());
        usuario.setCorreo(dto.getCorreo());
        usuario.setTelefono(dto.getTelefono());
        usuario.setDireccion(dto.getDireccion());
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            usuario.setPassword(dto.getPassword());
        }
        usuario.setRol(dto.getRol());

        return usuarioRepository.save(usuario);
    }


}
