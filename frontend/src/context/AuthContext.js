"use client";

import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import * as authService from "@/services/auth";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Al cargar la página preguntamos si ya hay una sesión activa
  useEffect(() => {
    let activo = true;

    authService.obtenerSesion().then((usuarioActual) => {
      if (activo) {
        setUsuario(usuarioActual);
        setCargando(false);
      }
    });

    return () => {
      activo = false;
    };
  }, []);

  const login = useCallback(async (correo, password) => {
    const resultado = await authService.iniciarSesion({ correo, password });
    if (resultado.ok) setUsuario(resultado.usuario);
    return resultado;
  }, []);

  const registrar = useCallback(async (datos) => {
    const resultado = await authService.registrarCuenta(datos);
    if (resultado.ok) setUsuario(resultado.usuario);
    return resultado;
  }, []);

  const logout = useCallback(async () => {
    await authService.cerrarSesion();
    setUsuario(null);
  }, []);

  // Vuelve a leer los datos del usuario (por ejemplo, tras editar el perfil)
  const refrescar = useCallback(async () => {
    setUsuario(await authService.obtenerSesion());
  }, []);

  const valor = useMemo(
    () => ({ usuario, cargando, login, registrar, logout, refrescar }),
    [usuario, cargando, login, registrar, logout, refrescar]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}