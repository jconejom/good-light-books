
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
        price: 5000
    },
    {
        id: 2,
        title: "Orgullo y prejuicio",
        author: "Jane Austen",
        category: "Romance",
        price: 6500
    },
    {
        id: 3,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Fantasía",
        price: 8000
    },
    {
        id: 4,
        title: "Cumbres borrascosas",
        author: "Emily Brontë",
        category: "Romance",
        price: 7000
    },
    {
        id: 5,
        title: "Sherlock Holmes",
        author: "Arthur Conan Doyle",
        category: "Misterio",
        price: 6000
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

                <span class="book-category">
                    ${book.category}
                </span>

                <h3>${book.title}</h3>

                <p class="book-author">
                    ${book.author}
                </p>

                <p class="book-price">
                    ₡${book.price.toLocaleString("es-CR")}
                </p>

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
