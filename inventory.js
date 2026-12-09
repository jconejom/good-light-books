
/* =================================
   GOOD LIGHT BOOKS
   INVENTARIO DE LIBROS
================================= */

// 1. INVENTARIO


const books = [
    {
        id: 1,
        title: "El principito",
        author: "Antoine de Saint-Exupéry",
        category: "Fantasía",
        price: 5000,
        condition: "Segunda mano",
        available: true,
        isFeatured: true,
        arrivalDate: "2026-12-01",
        description: "Una historia sobre la amistad, el amor y la importancia de ver más allá de lo evidente.",
        image: "https://placehold.co/400x550/FEE6D2/663D2D?text=El+Principito"
    },
    {
        id: 2,
        title: "Orgullo y prejuicio",
        author: "Jane Austen",
        category: "Romance",
        price: 6500,
        condition: "Nuevo",
        available: true,
        isFeatured: true,
        arrivalDate: "2026-12-09",
        description: "Una novela sobre las relaciones, las primeras impresiones y las convenciones sociales.",
        image: "https://placehold.co/400x550/DBC158/663D2D?text=Orgullo+y+Prejuicio"
    },
    {
        id: 3,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Fantasía",
        price: 8000,
        condition: "Segunda mano",
        available: true,
        isFeatured: false,
        arrivalDate: "2026-12-05",
        description: "Una aventura fantástica sobre la amistad, el valor y el descubrimiento de un mundo mágico.",
        image: "https://placehold.co/400x550/FEE6D2/663D2D?text=Harry+Potter"
    },
    {
        id: 4,
        title: "Cumbres borrascosas",
        author: "Emily Brontë",
        category: "Romance",
        price: 7000,
        condition: "Nuevo",
        available: true,
        isFeatured: true,
        arrivalDate: "2026-12-01",
        description: "Una historia de amor, pasión y conflictos familiares en los páramos ingleses.",
        image: "https://placehold.co/400x550/DBC158/663D2D?text=Cumbres+Borrascosas"
    },
    {
        id: 5,
        title: "Sherlock Holmes",
        author: "Arthur Conan Doyle",
        category: "Misterio",
        price: 6000,
        condition: "Segunda mano",
        available: false,
        isFeatured: false,
        arrivalDate: "2026-12-08",
        description: "Una colección de misterios protagonizados por el famoso detective y su compañero Watson.",
        image: "https://placehold.co/400x550/FEE6D2/663D2D?text=Sherlock+Holmes"
    }
];



// 2. SELECCIONAR ELEMENTOS HTML

const bookList = document.getElementById("book-list");

const searchInput = document.getElementById("search-input");

const categoryFilter = document.getElementById("category-filter");

const conditionFilter = document.getElementById("condition-filter");

// 3. MOSTRAR LIBROS


function displayBooks(bookArray) {

    if (bookArray.length === 0) {
        bookList.innerHTML = `
            <p class="no-results">
                No encontramos libros con esos criterios.
            </p>
        `;
        return;
    }

    bookList.innerHTML = bookArray.map(book => {

        return `
            <article class="book-card" data-book-id="${book.id}">

                <div class="book-cover cover-${book.id}">
                    <span class="cover-label">
                        GOOD LIGHT BOOKS
                    </span>

                    <h3>${book.title}</h3>

                    <span class="cover-author">
                        ${book.author}
                    </span>
                </div>

                <div class="book-info">

                    <div class="book-tags">
                        <span class="book-category">
                            ${book.category}
                        </span>

                        <span class="book-condition">
                            ${book.condition}
                        </span>
                    </div>

                    <h3 class="book-title">
                        ${book.title}
                    </h3>

                    <p class="book-author">
                        ${book.author}
                    </p>

                    <p class="book-price">
                        ₡${book.price.toLocaleString("es-CR")}
                    </p>

                    <p class="book-availability">
                        ${book.available ? "Disponible" : "Agotado"}
                    </p>

                </div>

            </article>
        `;

    }).join("");
}




// 4. BUSCAR Y FILTRAR LIBROS


function filterBooks() {

    const searchText = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const selectedCondition = conditionFilter.value;

    const filteredBooks = books.filter(book => {

        // Comprobar título o autor
        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        // Comprobar categoría
        const matchesCategory =
            selectedCategory === "all" ||
            book.category === selectedCategory;

        // Comprobar condición
        const matchesCondition =
            selectedCondition === "all" ||
            book.condition === selectedCondition;

        // Todas las condiciones deben cumplirse
        return matchesSearch &&
               matchesCategory &&
               matchesCondition;

    });

    displayBooks(filteredBooks);

}



// 5. DETECTAR ACCIONES DEL USUARIO

searchInput.addEventListener("input", filterBooks);

categoryFilter.addEventListener("change", filterBooks);

conditionFilter.addEventListener("change", filterBooks);

// 6. MOSTRAR TODOS LOS LIBROS AL INICIAR

displayBooks(books);


/* =================================
   DETALLES DEL LIBRO
================================= */

const bookDialog = document.getElementById("book-dialog");

const bookDetailContent = document.getElementById("book-detail-content");

const closeDialog = document.getElementById("close-dialog");



/* =================================
   EVENTOS PARA ABRIR DETALLES
================================= */

// Obtener los contenedores
const freshArrivalsContainer = document.getElementById(
    "fresh-arrivals-list"
);
// Contenedor de libros recomendados
const goodFindsContainer = document.getElementById(
    "good-finds-list"
);

// Botones del carrusel
const carouselPrev = document.getElementById("carousel-prev");
const carouselNext = document.getElementById("carousel-next");


// Función reutilizable para abrir los detalles
function handleBookCardClick(event) {

    const selectedCard = event.target.closest(".book-card");

    if (!selectedCard) {
        return;
    }

    const bookId = Number(selectedCard.dataset.bookId);

    const selectedBook = books.find(book => {
        return book.id === bookId;
    });

    if (!selectedBook) {
        return;
    }

    // Mostrar información del libro
    bookDetailContent.innerHTML = `

        <div class="detail-category">
            ${selectedBook.category}
        </div>

        <h2>${selectedBook.title}</h2>

        <p class="detail-author">
            ${selectedBook.author}
        </p>

        <p class="detail-description">
            ${selectedBook.description}
        </p>

        <p class="detail-condition">
            Condición: ${selectedBook.condition}
        </p>

        <p class="detail-price">
            ₡${selectedBook.price.toLocaleString("es-CR")}
        </p>

        <p class="detail-availability">
            ${selectedBook.available ? "Disponible" : "Agotado"}
        </p>

    `;

    bookDialog.showModal();
}


// Conectar ambos catálogos a la misma función
bookList.addEventListener("click", handleBookCardClick);

freshArrivalsContainer.addEventListener(
    "click",
    handleBookCardClick
);



// Cerrar la ventana con el botón
closeDialog.addEventListener("click", function() {
    bookDialog.close();
});


// Cerrar al hacer clic fuera del contenido
bookDialog.addEventListener("click", function(event) {

    if (event.target === bookDialog) {
        bookDialog.close();
    }

});


/* =================================
   FRESHLY ARRIVED
================================= */

function displayFreshArrivals() {

    const freshArrivalsList = document.getElementById(
        "fresh-arrivals-list"
    );

    // Ordenar libros por fecha, del más reciente al más antiguo
    const recentBooks = [...books]
        .sort((a, b) => {
            return new Date(b.arrivalDate) - new Date(a.arrivalDate);
        })
        .slice(0, 3);

    // Mostrar los tres libros más recientes
    freshArrivalsList.innerHTML = recentBooks.map(book => {

        return `
            <article class="book-card" data-book-id="${book.id}">

                <div class="book-cover cover-${book.id}">
                    <span class="cover-label">
                        GOOD LIGHT BOOKS
                    </span>

                    <h3>${book.title}</h3>

                    <span class="cover-author">
                        ${book.author}
                    </span>
                </div>

                <div class="book-info">

                    <span class="book-condition">
                        ${book.condition}
                    </span>

                    <h3 class="book-title">
                        ${book.title}
                    </h3>

                    <p class="book-author">
                        ${book.author}
                    </p>

                    <p class="book-price">
                        ₡${book.price.toLocaleString("es-CR")}
                    </p>

                </div>

            </article>
        `;

    }).join("");
}


// Ejecutar la función
displayFreshArrivals();

/* =================================
   THE GOOD FINDS
================================= */

function displayGoodFinds() {

    // Seleccionar solamente libros recomendados
    const featuredBooks = books.filter(book => {
        return book.isFeatured === true;
    });

    // Mostrar las tarjetas
    if (featuredBooks.length === 0) {
        goodFindsContainer.innerHTML = `
            <p>No hay recomendaciones disponibles.</p>
        `;
        return;
    }

    goodFindsContainer.innerHTML = featuredBooks.map(book => {

        return `
            <article class="book-card" data-book-id="${book.id}">

                <div class="book-cover cover-${book.id}">

                    <span class="cover-label">
                        GOOD LIGHT BOOKS
                    </span>

                    <h3>${book.title}</h3>

                    <span class="cover-author">
                        ${book.author}
                    </span>

                </div>

                <div class="book-info">

                    <div class="book-tags">

                        <span class="book-category">
                            ${book.category}
                        </span>

                        <span class="book-condition">
                            ${book.condition}
                        </span>

                    </div>

                    <h3 class="book-title">
                        ${book.title}
                    </h3>

                    <p class="book-author">
                        ${book.author}
                    </p>

                    <p class="book-price">
                        ₡${book.price.toLocaleString("es-CR")}
                    </p>

                    <p class="book-availability">
                        ${book.available ? "Disponible" : "Agotado"}
                    </p>

                </div>

            </article>
        `;

    }).join("");
}


// Ejecutar la función
displayGoodFinds();


// Abrir los detalles utilizando la ventana modal existente
goodFindsContainer.addEventListener(
    "click",
    handleBookCardClick
);


// Navegación del carrusel
carouselPrev.addEventListener("click", function() {

    goodFindsContainer.scrollBy({
        left: -300,
        behavior: "smooth"
    });

});


carouselNext.addEventListener("click", function() {

    goodFindsContainer.scrollBy({
        left: 300,
        behavior: "smooth"
    });

});


