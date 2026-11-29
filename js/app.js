// ==========================================
// 1. ESTADO DE LA APLICACIÓN (Array de objetos)
// ==========================================
let productos = [
    { id: Date.now() + 1, nombre: "Hamburguesa Doble Cheddar", precio: 4800, categoria: "Hamburguesas" },
    { id: Date.now() + 2, nombre: "Papas Rústicas", precio: 2200, categoria: "Promociones" },
    { id: Date.now() + 3, nombre: "Coca Cola 500ml", precio: 1500, categoria: "Bebidas" }
];

// ==========================================
// 2. REFERENCIAS AL DOM
// ==========================================
const contenedorProductos = document.querySelector('#contenedor-productos');
const formulario = document.querySelector('#form-producto');
const inputId = document.querySelector('#producto-id');
const inputNombre = document.querySelector('#nombre');
const inputPrecio = document.querySelector('#precio');
const inputCategoria = document.querySelector('#categoria');
const btnSubmit = document.querySelector('#btn-submit');
const btnCancelar = document.querySelector('#btn-cancelar');
const tituloForm = document.querySelector('#titulo-form');
const buscador = document.querySelector('#buscador');
const mensajeGlobal = document.querySelector('#mensaje-global');

// ==========================================
// 3. FUNCIONES
// ==========================================

// Función para mostrar mensajes globales (Éxito o Error)
const mostrarMensaje = (texto, tipo = 'exito') => {
    mensajeGlobal.textContent = texto;
    mensajeGlobal.className = tipo === 'exito' ? 'mensaje-exito' : 'mensaje-error';
    mensajeGlobal.style.display = 'block';
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        mensajeGlobal.style.display = 'none';
    }, 3000);
};

// Función para mostrar errores en los inputs individuales
const mostrarErrorInput = (input, idError, texto) => {
    const spanError = document.querySelector(`#${idError}`);
    if (texto) {
        input.style.borderColor = 'var(--color-error)';
        spanError.textContent = texto;
        spanError.style.display = 'block';
    } else {
        input.style.borderColor = '';
        spanError.textContent = '';
        spanError.style.display = 'none';
    }
};

// Renderizar el listado en el DOM
const renderizarProductos = (listaAMostrar = productos) => {
    // Limpiar el contenedor
    contenedorProductos.replaceChildren();

    // Si no hay elementos, mostrar mensaje
    if (listaAMostrar.length === 0) {
        const vacio = document.createElement('p');
        vacio.textContent = 'No se encontraron productos para mostrar.';
        vacio.style.color = 'var(--texto-gris)';
        vacio.style.fontSize = '1.2rem';
        contenedorProductos.appendChild(vacio);
        return;
    }

    // Recorrer y crear las tarjetas
    listaAMostrar.forEach((prod) => {
        const articulo = document.createElement('article');
        
        // Usamos textContent para evitar inyección de HTML (seguridad)
        const titulo = document.createElement('h3');
        titulo.textContent = prod.nombre;
        
        const info = document.createElement('p');
        info.textContent = `Categoría: ${prod.categoria}`;
        
        const divPrecioBtn = document.createElement('div');
        divPrecioBtn.className = 'precio-y-boton';
        
        const precio = document.createElement('span');
        precio.className = 'precio';
        precio.textContent = `$ ${prod.precio}`;
        
        // Botones
        const btnGroup = document.createElement('div');
        btnGroup.style.display = 'flex';
        btnGroup.style.gap = '10px';

        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.className = 'btn-agregar'; // Reutilizamos estilos
        btnEditar.style.backgroundColor = '#333';
        btnEditar.addEventListener('click', () => prepararEdicion(prod.id));

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'btn-agregar';
        btnEliminar.style.backgroundColor = 'var(--color-error)';
        btnEliminar.addEventListener('click', () => eliminarProducto(prod.id));

        btnGroup.appendChild(btnEditar);
        btnGroup.appendChild(btnEliminar);
        
        divPrecioBtn.appendChild(precio);
        divPrecioBtn.appendChild(btnGroup);

        articulo.appendChild(titulo);
        articulo.appendChild(info);
        articulo.appendChild(divPrecioBtn);

        contenedorProductos.appendChild(articulo);
    });
};

// Preparar el formulario para Editar
const prepararEdicion = (id) => {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;

    // Llenar el formulario
    inputId.value = producto.id;
    inputNombre.value = producto.nombre;
    inputPrecio.value = producto.precio;
    inputCategoria.value = producto.categoria;

    // Cambiar textos del formulario
    tituloForm.textContent = 'Editar Producto';
    btnSubmit.textContent = 'Actualizar Producto';
    btnCancelar.style.display = 'block'; // Mostrar botón cancelar

    // Hacer scroll hacia el formulario suavemente
    formulario.scrollIntoView({ behavior: 'smooth' });
};

// Eliminar un producto
const eliminarProducto = (id) => {
    // Requisito 7: Pedir confirmación
    const confirmar = confirm('¿Estás seguro de que querés eliminar este producto?');
    
    if (confirmar) {
        productos = productos.filter(p => p.id !== id);
        renderizarProductos();
        mostrarMensaje('Producto eliminado correctamente.');
    }
};

// ==========================================
// 4. EVENTOS
// ==========================================

// Evento Submit del formulario (Alta y Edición)
formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    // Obtener valores y quitar espacios
    const nombre = inputNombre.value.trim();
    const precio = Number(inputPrecio.value);
    const categoria = inputCategoria.value;
    const idEditando = inputId.value;

    // VALIDACIONES (Requisito 8)
    let hayError = false;
    mostrarErrorInput(inputNombre, 'error-nombre', '');
    mostrarErrorInput(inputPrecio, 'error-precio', '');
    mostrarErrorInput(inputCategoria, 'error-categoria', '');

    if (nombre === '') {
        mostrarErrorInput(inputNombre, 'error-nombre', 'El nombre es obligatorio.');
        hayError = true;
    }
    if (isNaN(precio) || precio <= 0) {
        mostrarErrorInput(inputPrecio, 'error-precio', 'Ingresá un precio válido mayor a 0.');
        hayError = true;
    }
    if (categoria === '') {
        mostrarErrorInput(inputCategoria, 'error-categoria', 'Seleccioná una categoría.');
        hayError = true;
    }

    if (hayError) return; // Si hay error, detenemos el flujo

    // Si es Alta o Edición
    if (idEditando) {
        // EDICIÓN
        const index = productos.findIndex(p => p.id === Number(idEditando));
        if (index !== -1) {
            productos[index] = { id: Number(idEditando), nombre, precio, categoria };
            mostrarMensaje('Producto actualizado con éxito.');
        }
    } else {
        // ALTA
        const nuevoProducto = {
            id: Date.now(), // ID único
            nombre,
            precio,
            categoria
        };
        productos.push(nuevoProducto);
        mostrarMensaje(`Producto "${nombre}" agregado con éxito.`);
    }

    // Resetear formulario y renderizar
    formulario.reset();
    inputId.value = '';
    tituloForm.textContent = 'Agregar Producto';
    btnSubmit.textContent = 'Guardar Producto';
    btnCancelar.style.display = 'none';
    
    renderizarProductos();
});

// Evento para Cancelar Edición
btnCancelar.addEventListener('click', () => {
    formulario.reset();
    inputId.value = '';
    tituloForm.textContent = 'Agregar Producto';
    btnSubmit.textContent = 'Guardar Producto';
    btnCancelar.style.display = 'none';
    mostrarErrorInput(inputNombre, 'error-nombre', '');
    mostrarErrorInput(inputPrecio, 'error-precio', '');
    mostrarErrorInput(inputCategoria, 'error-categoria', '');
});

// Evento para el Buscador (Filtro - Requisito 9)
buscador.addEventListener('input', (e) => {
    const texto = e.target.value.trim().toLowerCase();
    
    // Filtrar el array por nombre o categoría
    const filtrados = productos.filter(p => 
        p.nombre.toLowerCase().includes(texto) || 
        p.categoria.toLowerCase().includes(texto)
    );

    renderizarProductos(filtrados);
});

// ==========================================
// 5. INICIALIZACIÓN
// ==========================================
// Renderizamos los productos iniciales al cargar la página
renderizarProductos();