
package com.library.config;

import com.library.entity.Book;
import com.library.repository.BookRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initData(BookRepository repo) {
        return args -> {
            repo.save(new Book("To Kill a Mockingbird", "Harper Lee", "Available"));
            repo.save(new Book("1984", "George Orwell", "Issued"));
            repo.save(new Book("The Great Gatsby", "F. Scott Fitzgerald", "Available"));
        };
    }
}
