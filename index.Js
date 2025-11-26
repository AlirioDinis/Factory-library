    const myLibrary = [];

    // Factory Function
    function createBook(title, author, pages, read) {
      return {
        id: crypto.randomUUID(),
        title,
        author,
        pages,
        read,
        toggleRead() {
          this.read = this.read === "sim" ? "nao" : "sim";
        }
      };
    }

    // Renderizar livros na tela
    function renderLibrary() {
      const libraryDiv = document.getElementById("library");
      libraryDiv.innerHTML = ""; // limpa antes de renderizar

      myLibrary.forEach(book => {
        const card = document.createElement("div");
        card.classList.add("book-card");

        card.innerHTML = `
          <h3>${book.title}</h3>
          <p><strong>Autor:</strong> ${book.author}</p>
          <p><strong>Páginas:</strong> ${book.pages}</p>
          <p><strong>Lido:</strong> ${book.read}</p>
        `;

        libraryDiv.appendChild(card);
      });
    }

    // Captura do formulário
    const form = document.getElementById("bookForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.getElementById("title").value;
      const author = document.getElementById("author").value;
      const pages = document.getElementById("pages").value;
      const read = document.getElementById("read").value;

      const newBook = createBook(title, author, pages, read);
      myLibrary.push(newBook);

      renderLibrary(); // atualiza a tela
      form.reset();
    });
