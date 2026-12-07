# Sistema de Gestión de Casos de Rescate Animal

## Descripción

Proyecto académico orientado al diseño y desarrollo de un sistema para gestionar casos de animales rescatados, organizar su atención y facilitar el seguimiento de los casos registrados.

## Unidad 1

Diseño y arquitectura del sistema, documentación y diagramas del proyecto.

## Unidad 2

Construcción del prototipo estructural mediante HTML5.

### Páginas del prototipo

- `index.html`: panel principal del sistema.
- `reportar.html`: formulario para registrar animales rescatados.
- `rescates.html`: listado de casos registrados.

## Tecnologías

- HTML5
- CSS3
- Git
- GitHub
- Visual Studio Code

## Ramas de trabajo

- `main`: versión principal.
- `develop`: integración de avances.
- `feature/maquetacion-html`: desarrollo de la maquetación HTML5.
- `feature/ui-kit`: desarrollo de la biblioteca de componentes UI Kit.

## Maquetación HTML - Unidad 1

Se implementó la estructura inicial del sistema utilizando HTML5 semántico.

### Páginas desarrolladas

- `index.html`: página principal del sistema.
- `reportar.html`: formulario para registrar nuevos casos de rescate.
- `rescates.html`: listado de casos de rescate registrados.

### Recursos gráficos

Las imágenes utilizadas en el proyecto se encuentran organizadas en la carpeta `assets/img/`.

### Rama de desarrollo

Los cambios correspondientes a la maquetación HTML se gestionaron mediante la rama `feature/maquetacion-html`.

---

## Biblioteca de componentes UI Kit

La carpeta `ui-kit/` contiene una página demostrativa de componentes reutilizables desarrollados con HTML5 y CSS3 puro. Su finalidad es mantener una identidad visual uniforme en las diferentes páginas del Sistema de Gestión de Casos de Rescate Animal.

### Archivos principales

- `ui-kit/index.html`: página de demostración de los componentes.
- `ui-kit/style.css`: hoja de estilos con variables, reglas de presentación, estados de interacción y diseño adaptable.
- `assets/img/`: imágenes compartidas por el proyecto y utilizadas en las tarjetas demostrativas.

### Cómo visualizar el UI Kit

1. Clona o descarga el repositorio.
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Abre `ui-kit/index.html`.
4. Ejecuta el archivo con la extensión **Live Server** o ábrelo directamente en un navegador.
5. Comprueba las secciones de colores, botones, formularios, tarjetas y alertas.

Es necesario conservar la estructura de carpetas para que las rutas relativas de la hoja de estilos y de las imágenes funcionen correctamente.

### Guía básica de uso de los componentes

Los componentes se reutilizan mediante las clases CSS definidas en `ui-kit/style.css`. Para utilizarlos en otra página HTML del proyecto, se debe enlazar la hoja de estilos con la ruta correspondiente. Por ejemplo, desde una página ubicada en la raíz del proyecto:

```html
<link rel="stylesheet" href="ui-kit/style.css">
```

Si la página está dentro de la carpeta `ui-kit/`, el enlace utilizado en la demostración es:

```html
<link rel="stylesheet" href="style.css">
```

#### 1. Botones

Se pueden combinar la clase base `btn` con una clase de variante para representar diferentes acciones:

```html
<button type="button" class="btn btn-primary">Registrar rescate</button>
<button type="button" class="btn btn-secondary">Consultar casos</button>
<button type="button" class="btn btn-danger">Eliminar registro</button>
```

- `btn-primary`: acción principal.
- `btn-secondary`: acción secundaria.
- `btn-danger`: acción destructiva o que requiere precaución.

Los estilos contemplan estados como `:hover`, `:focus` y `:active`.

#### 2. Campos de formulario

Los campos de texto, selección y descripción utilizan estilos comunes para mantener una presentación uniforme:

```html
<div class="form-group">
    <label for="nombre-animal">Nombre del animal</label>
    <input
        type="text"
        id="nombre-animal"
        name="nombre-animal"
        placeholder="Ej. Firulais">
</div>

<div class="form-group">
    <label for="especie">Categoría del animal</label>
    <select id="especie" name="especie">
        <option value="">Seleccionar categoría</option>
        <option value="perro">Perro</option>
        <option value="gato">Gato</option>
        <option value="fauna">Fauna silvestre</option>
    </select>
</div>
```

La clase `form-group` organiza cada campo con su etiqueta. Los estilos de foco permiten identificar el control activo.

#### 3. Tarjetas de animales

La clase `animal-card` permite presentar información resumida de un caso de rescate. Se pueden adaptar el título, la descripción, la imagen y los datos del animal:

```html
<article class="animal-card">
    <img
        src="assets/img/perro.png"
        alt="Perro rescatado"
        class="animal-image">

    <div class="animal-content">
        <span class="badge badge-high">Urgencia alta</span>
        <h3>Perro rescatado</h3>
        <p>Animal encontrado en situación de vulnerabilidad.</p>

        <div class="card-details">
            <span>Especie: Perro</span>
            <span>Estado: En atención</span>
        </div>

        <button type="button" class="btn btn-primary btn-small">
            Ver detalles
        </button>
    </div>
</article>
```

La tarjeta utiliza las clases `animal-card`, `animal-image`, `animal-content` y `card-details` para organizar su contenido.

#### 4. Etiquetas de urgencia y estado

Las etiquetas permiten identificar visualmente la prioridad o situación de un caso:

```html
<span class="badge badge-high">Alta</span>
<span class="badge badge-medium">Media</span>
<span class="badge badge-low">Baja</span>

<span class="badge badge-success">Atendido</span>
<span class="badge badge-warning">Pendiente</span>
<span class="badge badge-info">En proceso</span>
```

- `badge-high`, `badge-medium` y `badge-low`: niveles de urgencia.
- `badge-success`, `badge-warning` y `badge-info`: estados informativos del caso.

#### 5. Alertas

Las alertas comunican mensajes generales sobre el resultado o la situación de una operación:

```html
<div class="alert alert-success" role="status">
    El caso fue registrado correctamente.
</div>

<div class="alert alert-warning" role="status">
    El caso necesita revisión.
</div>

<div class="alert alert-danger" role="alert">
    No se pudo completar la operación.
</div>
```

- `alert-success`: mensaje de confirmación.
- `alert-warning`: advertencia que requiere atención.
- `alert-danger`: error o situación crítica.

### Personalización de colores

La hoja `ui-kit/style.css` define variables CSS en `:root` para centralizar los colores de la interfaz. Se pueden consultar y modificar allí para mantener la coherencia visual:

```css
:root {
    --color-primary: #176B87;
    --color-secondary: #E7EEF3;
    --color-success: #27834A;
    --color-danger: #B83232;
    --color-warning: #D99A25;
}
```

Antes de cambiar una variable, se recomienda revisar sus usos en la hoja de estilos para conservar el contraste y la consistencia de los componentes.

### Recomendaciones de reutilización

- Mantener los nombres de clases existentes para aprovechar los estilos definidos.
- Combinar la clase base del componente con su variante, por ejemplo `btn btn-primary`.
- Utilizar etiquetas `label` asociadas a los campos mediante `for` e `id`.
- Incluir textos alternativos descriptivos en las imágenes mediante `alt`.
- Conservar las rutas relativas de CSS e imágenes según la ubicación de cada archivo.
- Verificar la presentación en diferentes tamaños de pantalla y comprobar la navegación con teclado.

**Nota:** el UI Kit es una biblioteca demostrativa de presentación. Los botones y formularios incluidos en la página de muestra no implementan por sí mismos operaciones de registro, almacenamiento o envío de datos. Esas funciones requieren programación adicional.


