# Backlog de mi-portafolio

Este archivo es el **plan** del proyecto. Cada historia de usuario (HU) de aquí
se convierte en un **issue** en GitHub, se pone en el **tablero** de GitHub
Projects y se cierra con un **commit** que diga `closes #número`.

Formato de cada criterio de aceptación:

> `- [ ] Dado <contexto>, cuando <acción>, entonces <resultado esperado>.`

Cuando crees el issue en GitHub, escribe su número en la línea **Issue:**
(por ejemplo `**Issue:** #4`).

---

## HU-01 · Menú de navegación fijo  ✅ (ejemplo resuelto)

**Historia:** Como visitante del portafolio, quiero un menú fijo en la parte superior, para ir a cualquier sección sin hacer scroll.

**Etiquetas:** historia, frontend, prioridad-alta · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio, cuando miro la parte superior, entonces veo un menú con enlaces a "Sobre mí", "Proyectos" y "Contacto".
- [ ] Dado que estoy en la parte de arriba, cuando hago clic en "Proyectos", entonces la página baja hasta la sección de proyectos.
- [ ] Dado que hice scroll hasta el final, cuando miro la parte superior de la pantalla, entonces el menú sigue visible.

**Issue:** #1 

---

## HU-02 · Sección de habilidades  ✅ (ejemplo resuelto)

**Historia:** Como reclutador, quiero ver las habilidades técnicas del aprendiz en una lista, para evaluar rápidamente si su perfil encaja con la vacante.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio, cuando llego a la sección "Habilidades", entonces veo al menos 6 habilidades técnicas.
- [ ] Dado que estoy en la sección "Habilidades", cuando la leo, entonces las habilidades están agrupadas en "Frontend" y "Herramientas".
- [ ] Dado que estoy en el menú, cuando hago clic en "Habilidades", entonces la página baja hasta esa sección.

**Issue:** #2

---

## HU-03 · Pie de página con redes

**Historia:** Como visitante, quiero un pie de página con el año y los enlaces a las redes del aprendiz, para contactarlo desde cualquier parte de la página.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio, cuando llego al final de la página, entonces veo un pie de página.
- [ ] Dado que veo el pie de página, cuando reviso su contenido, entonces encuentro el símbolo ©, el año 2026 y el nombre del aprendiz.
- [ ] Dado que estoy en el pie de página, cuando hago clic en un enlace de una red social, entonces se abre el destino en una pestaña nueva.

**Issue:** #3

---

## HU-04 · Enlace al repositorio en cada proyecto

**Historia:** Como reclutador, quiero que cada tarjeta de proyecto tenga un enlace a su repositorio en GitHub, para revisar el código que escribió el aprendiz.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que abro la sección de proyectos, cuando reviso una tarjeta, entonces encuentro un enlace para ver su código.
- [ ] Dado que veo el enlace de un proyecto, cuando leo su texto, entonces dice "Ver código".
- [ ] Dado que hago clic en "Ver código", cuando se abre el repositorio de GitHub, entonces se muestra en una pestaña nueva.

**Issue:** #4

---

## HU-05 · Portafolio adaptable al celular

**Historia:** Como visitante que usa el celular, quiero que el portafolio se vea bien en pantallas pequeñas, para leerlo sin hacer zoom ni scroll horizontal.

**Etiquetas:** historia, frontend, prioridad-alta · **Estimación:** M

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio en una pantalla menor a 600 px, cuando veo las tarjetas de proyectos, entonces aparecen organizadas en una sola columna.
- [ ] Dado que navego desde un celular, cuando reviso el contenido, entonces los textos y elementos se ajustan al ancho de la pantalla.
- [ ] Dado que uso el portafolio desde un celular, cuando navego por la página, entonces no necesito hacer scroll horizontal para ver el contenido.

**Issue:** #5

---

## HU-06 · Botón para volver arriba

**Historia:** Como visitante del portafolio, quiero un botón para volver al inicio de la página, para navegar fácilmente después de revisar el contenido.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que estoy en una parte inferior del portafolio, cuando aparece el botón "Volver arriba", entonces puedo identificarlo fácilmente.
- [ ] Dado que hago clic en el botón "Volver arriba", cuando se ejecuta la acción, entonces la página regresa a la parte superior.
- [ ] Dado que estoy en la parte superior de la página, cuando reviso el botón, entonces no interfiere con el menú de navegación.

**Issue:** #6