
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
        image: "https://placehold.co/400x550/FEE6D2/663D2D?text=Sherlock+Holmes"
    }
];



// 2. SELECCIONAR ELEMENTOS HTML

const bookList = document.getElementById("book-list");

const searchInput = document.getElementById("search-input");

const categoryFilter = document.getElementById("category-filter");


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
            <article class="book-card">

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

    const filteredBooks = books.filter(book => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            book.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayBooks(filteredBooks);

}


// 5. DETECTAR ACCIONES DEL USUARIO

searchInput.addEventListener("input", filterBooks);

categoryFilter.addEventListener("change", filterBooks);


// 6. MOSTRAR TODOS LOS LIBROS AL INICIAR

displayBooks(books);
