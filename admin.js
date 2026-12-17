
// Recuperar los libros guardados en el navegador
const adminBooks = JSON.parse(localStorage.getItem("adminBooks")) || [];

// Obtener el contenedor del inventario
const adminBookList = document.getElementById("admin-book-list");

function displayAdminBooks() {

    // Limpiar el contenido anterior
    adminBookList.innerHTML = "";

    // Recorrer todos los libros
    adminBooks.forEach(function(book) {

        // Crear una tarjeta
        const bookCard = document.createElement("article");

        bookCard.classList.add("admin-book-card");

        // Crear el título
        const title = document.createElement("h3");
        title.textContent = book.title;

        // Crear el autor
        const author = document.createElement("p");
        author.textContent = "Autor: " + book.author;

        // Crear el precio
        const price = document.createElement("p");
        price.textContent = "Precio: ₡" + book.price.toLocaleString("es-CR");

        // Crear la condición
        const condition = document.createElement("p");
        condition.textContent = "Condición: " + book.condition;

        // Mostrar disponibilidad
        const availability = document.createElement("p");
        availability.textContent = book.available
            ? "Disponible"
            : "Agotado";

        // Agregar los elementos a la tarjeta
        bookCard.appendChild(title);
        bookCard.appendChild(author);
        bookCard.appendChild(price);
        bookCard.appendChild(condition);
        bookCard.appendChild(availability);

        // Crear botón para eliminar el libro
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Eliminar";
        deleteButton.classList.add("delete-book-btn");

        // Guardar el ID del libro en el botón
        deleteButton.dataset.bookId = book.id;

        // Agregar el botón a la tarjeta
        bookCard.appendChild(deleteButton);

        // Agregar la tarjeta al inventario
        adminBookList.appendChild(bookCard);

    });
}
    // Mostrar los libros guardados al cargar la página
    displayAdminBooks();
    // Detectar cuando se presiona el botón Eliminar
    adminBookList.addEventListener("click", function(event) {

        // Comprobar si se presionó el botón Eliminar
        const deleteButton = event.target.closest(".delete-book-btn");

        if (!deleteButton) {
            return;
        }

        // Obtener el ID del libro
        const bookId = Number(deleteButton.dataset.bookId);

        // Buscar la posición del libro en el arreglo
        const bookIndex = adminBooks.findIndex(function(book) {
            return book.id === bookId;
        });

        // Confirmar antes de eliminar
        const confirmation = confirm("¿Estás segura de que deseas eliminar este libro?");

        if (!confirmation) {
            return;
        }

        // Eliminar el libro del arreglo
        adminBooks.splice(bookIndex, 1);

        // Actualizar localStorage
        localStorage.setItem("adminBooks", JSON.stringify(adminBooks));

        // Actualizar la lista visual
        displayAdminBooks();

    });

// Obtener el formulario
const bookForm = document.getElementById("book-form");

// Escuchar cuando se envía
bookForm.addEventListener("submit", function(event) {

    // Evitar que la página se recargue
    event.preventDefault();

    // Capturar los valores
    const title = document.getElementById("book-title").value;
    const author = document.getElementById("book-author").value;
    const category = document.getElementById("book-category").value;
    const price = Number(document.getElementById("book-price").value);
    const condition = document.getElementById("book-condition").value;
    const description = document.getElementById("book-description").value;

    const available = document.getElementById("book-available").checked;
    const isFeatured = document.getElementById("book-featured").checked;

    // Crear objeto del libro
    const newBook = {
        id: Date.now(),
        title: title,
        author: author,
        category: category,
        price: price,
        condition: condition,
        description: description,
        available: available,
        isFeatured: isFeatured
    };

    // Agregar el libro al inventario
    adminBooks.push(newBook);
    // Guardar el inventario en el navegador
    localStorage.setItem("adminBooks", JSON.stringify(adminBooks));

    // Actualizar la lista visual
    displayAdminBooks();
    

    // Limpiar el formulario
    bookForm.reset();

    alert("¡Libro registrado correctamente!");

});
