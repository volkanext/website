# Proyecto Website

## Primeros pasos

Para iniciar el servidor de desarrollo, ejecuta uno de los siguientes comandos según el gestor de paquetes que utilices:

```bash
npm run dev
```

```bash
yarn dev
```

```bash
pnpm dev
```

```bash
bun dev
```

Una vez iniciado, abre la dirección que aparezca en la terminal para ver el sitio en el navegador.

## Convención para los commits

Cada commit debe comenzar con el tipo de cambio seguido de una descripción breve y clara.

| Tipo               |  Emoji  |       Código corto        | Uso                                                                        |
| ------------------ | :-----: | :-----------------------: | -------------------------------------------------------------------------- |
| `feat` / `feature` |   ✨    |       `:sparkles:`        | Añadir una nueva funcionalidad.                                            |
| `fix` / `bugfix`   |   🐛    |          `:bug:`          | Corregir un error.                                                         |
| `hotfix`           |   🚑    |       `:ambulance:`       | Aplicar una corrección urgente en producción.                              |
| `refactor`         |   ♻️    |        `:recycle:`        | Reestructurar el código sin alterar su comportamiento.                     |
| `chore`            |   🔧    |        `:wrench:`         | Realizar tareas de mantenimiento, configuración o actualizar dependencias. |
| `release`          | 🚀 / 🔖 | `:rocket:` / `:bookmark:` | Publicar una versión o realizar un despliegue.                             |
| `docs`             |   📝    |         `:memo:`          | Modificar o ampliar la documentación.                                      |
| `style`            |   🎨    |          `:art:`          | Cambiar formato, estilos o diseño de la interfaz.                          |
| `test`             |   ✅    |   `:white_check_mark:`    | Añadir o actualizar pruebas unitarias o de integración.                    |
| `perf`             |   ⚡    |          `:zap:`          | Mejorar el rendimiento.                                                    |

### Formato recomendado

```text
"😊" <tipo>:<descripción breve>
```

### Ejemplos

```text
✨ feat(form): añadir el formulario de contacto
🐛 fix(email-validation): corregir la validación del correo electrónico
📝 docs(readme): actualizar las instrucciones de instalación
```
