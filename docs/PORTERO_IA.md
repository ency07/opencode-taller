# Portero de la IA

Las claves de Gemini, OpenRouter y Groq se guardan en Vercel. La página nunca las recibe: le pide la respuesta al portero (`api/ia.js`).

**Orden de control:** sesión de Supabase → correo permitido → pedido válido → tope del día → IA. Si falta una pieza, se cierra.

**Variables en Vercel (tipo Secret, entornos Preview y Production):**

| Nombre | Qué es |
|---|---|
| `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `GROQ_API_KEY` | Las claves que tengas. Basta con una. |
| `IA_CORREOS` | Correo o correos que pueden usar la IA, separados por coma. |
| `IA_TOPE_DIA` | Opcional. Pedidos por día; sin ella son 200. |

Después de crear o cambiar una variable hay que volver a desplegar.

**Contador:** `supabase-portero-ia.sql`, una sola vez en el SQL Editor del proyecto taller-pod.

**Límites a propósito:** en OpenRouter solo pasan modelos `:free`; la respuesta tiene un máximo; no se aceptan imágenes de más de 4 MB. La clave pegada a mano en la página sigue funcionando y manda sobre la guardada.

**Qué no cubre:** si alguien entra en tu cuenta del Taller, podría gastar hasta el tope del día. Por eso la clave debe tener además su propio tope de gasto en el proveedor.
