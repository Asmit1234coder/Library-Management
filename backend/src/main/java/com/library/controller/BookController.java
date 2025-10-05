
package com.library.controller;

import com.library.entity.Book;
import com.library.repository.BookRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {

    private final BookRepository repo;

    public BookController(BookRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Book> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public ResponseEntity<Book> addBook(@RequestBody Book b) {
        if (b.getStatus() == null || b.getStatus().isBlank()) {
            b.setStatus("Available");
        }
        Book saved = repo.save(b);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}/borrow")
    public ResponseEntity<Book> borrow(@PathVariable Long id) {
        Optional<Book> ob = repo.findById(id);
        if (ob.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found");
        }
        Book book = ob.get();
        book.setStatus("Issued");
        repo.save(book);
        return ResponseEntity.ok(book);
    }

    @PutMapping("/{id}/return")
    public ResponseEntity<Book> ret(@PathVariable Long id) {
        Optional<Book> ob = repo.findById(id);
        if (ob.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found");
        }
        Book book = ob.get();
        book.setStatus("Available");
        repo.save(book);
        return ResponseEntity.ok(book);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found");
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
