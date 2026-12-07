<img src="assets/haydato-icon.svg" width="64" height="64" alt="Logo de Haydato">

# Haydato RUC para VTEX IO

Consulta los datos fiscales de RUC desde el servidor de una aplicación VTEX IO. El cliente TypeScript usa el SDK de VTEX, consulta Haydato con una clave del servidor y devuelve el RUC, la razón social, el estado y la condición.

Usa este cliente desde una aplicación de servicio con builder `node`. Copia `node/clients/haydato.ts` y registra `HaydatoClient` con `this.getOrSet('haydato', HaydatoClient)` en el registro de clientes del servicio.

Agrega la política de acceso al `manifest.json` de tu aplicación.

```json
{
  "name": "outbound-access",
  "attrs": { "host": "haydato.com", "path": "/api/ruc/*" }
}
```

Invoca `ctx.clients.haydato.getRuc(ruc, apiKey)` desde un controlador de servidor autorizado. Recupera la clave de la configuración privada de tu instalación. Limita cada consulta a un operador o flujo autenticado y devuelve solo los campos que necesite la tienda.

Para probarlo en un workspace de desarrollo, enlaza tu aplicación existente con `vtex link` y consulta un RUC autorizado desde tu servicio. Este repositorio entrega el cliente y la política para el app de cada tienda.

[Guía oficial de clientes VTEX IO](https://developers.vtex.com/docs/guides/vtex-io-documentation-how-to-create-and-use-clients) · [Políticas de acceso externo](https://developers.vtex.com/docs/guides/accessing-external-resources-within-a-vtex-io-app)

Para validar el cliente de forma aislada, ejecuta `npm ci --ignore-scripts`, `npm run build` y `npm test`. En npm 12, la instalación también requiere `--allow-git=all` por una dependencia de Git que usa el SDK de VTEX.

## Guía para desarrolladores

### Requisitos

Aplicación VTEX IO de servicio con builder Node, SDK @vtex/api y workspace de desarrollo para validar la integración.

### Flujo de consulta

El paquete contiene un cliente de servidor para una app existente. Usa ExternalClient, valida el RUC ingresado y el devuelto, y exige razón social, estado y condición en la respuesta.

Todos los conectores consultan `GET https://haydato.com/api/ruc/{ruc}` desde el servidor. Mantén la clave fuera del repositorio y usa un RUC autorizado. Consulta los parámetros y la respuesta en la [referencia de RUC](https://haydato.com/documentacion#endpoint-ruc).

### Diagnóstico

Revisa la política de salida, el registro del cliente y la clave. Registra fallos sin incluir la clave ni el contenido completo de la respuesta.

### Verificación

Ejecuta npm run build y npm test después de instalar las dependencias. Para validar en VTEX, enlaza tu aplicación con vtex link en un workspace de desarrollo y prueba desde un controlador autorizado.

[Guía en Haydato](https://haydato.com/documentacion#vtex-io)
