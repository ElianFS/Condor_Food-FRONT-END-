package com.condorfood.usuario.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.condorfood.usuario.dto.UsuarioDTO;
import com.condorfood.usuario.model.Usuario;
import com.condorfood.usuario.repository.UsuarioRepository;

@ExtendWith(MockitoExtension.class)
class UsuarioServiceTest {

    @Mock
    private UsuarioRepository repository;

    @InjectMocks
    private UsuarioService service;

    // -------------------------
    // CREAR USUARIO OK
    // -------------------------
    @Test
    void crearUsuario_ok() {

        UsuarioDTO dto = new UsuarioDTO();
        dto.setCorreo("test@mail.com");
        dto.setRun("123");
        dto.setNombre("Juan");
        dto.setApellido("Perez");
        dto.setTelefono("999");
        dto.setDireccion("Santiago");
        dto.setPassword("1234");
        dto.setRol("USER");

        when(repository.existsByCorreo(dto.getCorreo())).thenReturn(false);
        when(repository.existsByRun(dto.getRun())).thenReturn(false);

        when(repository.save(any(Usuario.class)))
                .thenAnswer(i -> i.getArgument(0));

        Usuario resultado = service.crearUsuario(dto);

        assertNotNull(resultado);
        assertEquals("test@mail.com", resultado.getCorreo());
        assertEquals("123", resultado.getRun());

        verify(repository).save(any(Usuario.class));
    }

    // -------------------------
    // CREAR USUARIO - CORREO EXISTE
    // -------------------------
    @Test
    void crearUsuario_correoExiste() {

        UsuarioDTO dto = new UsuarioDTO();
        dto.setCorreo("test@mail.com");
        dto.setRun("123");

        when(repository.existsByCorreo(dto.getCorreo())).thenReturn(true);

        RuntimeException ex = assertThrows(RuntimeException.class, () -> {
            service.crearUsuario(dto);
        });

        assertEquals("El correo ya existe", ex.getMessage());
    }

    // -------------------------
    // LISTAR USUARIOS
    // -------------------------
    @Test
    void listarUsuarios() {

        when(repository.findAll())
                .thenReturn(Arrays.asList(new Usuario(), new Usuario()));

        List<Usuario> resultado = service.listarUsuarios();

        assertEquals(2, resultado.size());
    }

    // -------------------------
    // BUSCAR POR ID
    // -------------------------
    @Test
    void buscarUsuario() {

        Usuario u = new Usuario();
        u.setId(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(u));

        Usuario resultado = service.buscarUsuario(1L);

        assertEquals(1L, resultado.getId());
    }

    // -------------------------
    // BUSCAR POR CORREO
    // -------------------------
    @Test
    void buscarPorCorreo() {

        Usuario u = new Usuario();
        u.setCorreo("test@mail.com");

        when(repository.findByCorreo("test@mail.com"))
                .thenReturn(Optional.of(u));

        Usuario resultado = service.buscarPorCorreo("test@mail.com");

        assertEquals("test@mail.com", resultado.getCorreo());
    }

    // -------------------------
    // ELIMINAR OK
    // -------------------------
    @Test
    void eliminarUsuario() {

        Usuario u = new Usuario();
        u.setId(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(u));
        doNothing().when(repository).delete(u);

        String resultado = service.eliminarUsuario(1L);

        assertEquals("Usuario eliminado con éxito", resultado);
    }

    // -------------------------
    // ELIMINAR ERROR
    // -------------------------
    @Test
    void eliminarUsuario_noExiste() {

        when(repository.findById(1L)).thenReturn(Optional.empty());

        RuntimeException ex = assertThrows(RuntimeException.class, () -> {
            service.eliminarUsuario(1L);
        });

        assertEquals("Usuario no encontrado", ex.getMessage());
    }

    // -------------------------
    // ACTUALIZAR OK
    // -------------------------
    @Test
    void actualizarUsuario() {

        Usuario existente = new Usuario();
        existente.setId(1L);
        existente.setCorreo("old@mail.com");
        existente.setRun("111");

        UsuarioDTO dto = new UsuarioDTO();
        dto.setCorreo("new@mail.com");
        dto.setRun("222");
        dto.setNombre("Juan");

        when(repository.findById(1L)).thenReturn(Optional.of(existente));
        when(repository.existsByCorreo(dto.getCorreo())).thenReturn(false);
        when(repository.existsByRun(dto.getRun())).thenReturn(false);

        when(repository.save(any())).thenAnswer(i -> i.getArgument(0));

        Usuario resultado = service.actualizarUsuario(1L, dto);

        assertEquals("new@mail.com", resultado.getCorreo());
        assertEquals("222", resultado.getRun());
    }
}