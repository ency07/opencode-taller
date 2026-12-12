# js/vendor

Librerías de terceros servidas desde el propio proyecto (no desde un CDN).

| Archivo | Origen | Versión | Verificación |
|---|---|---|---|
| `supabase-js-2.119.0.umd.js` | `@supabase/supabase-js`, archivo `dist/umd/supabase.js` del paquete npm | 2.119.0 | Tarball verificado contra `dist.integrity` del registro npm: `sha512-MKP49G6bJbPhvsZDegZ/IXS/ITApPgplDCF5+F65KZ5kIArS5Y90WFxwvWYALx2bsxdrSuHvkCiXHYr3dU8+sw==` |

Licencia: MIT (`supabase-js-LICENSE.txt`).

## Cómo actualizarla

1. `npm pack @supabase/supabase-js@<versión>` y comprobar que el sha512 del `.tgz` coincide con `npm view @supabase/supabase-js@<versión> dist.integrity`.
2. Copiar `package/dist/umd/supabase.js` aquí con el nuevo número de versión en el nombre.
3. Cambiar la ruta en `js/sync-supabase.js` (función `loadLib`) y borrar el archivo anterior.
4. Probar en la vista previa de Vercel: iniciar sesión en la sincronización, guardar y recuperar.
