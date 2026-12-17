package com.enset.inventoryservice;

import com.enset.inventoryservice.dao.ProductRepo;
import com.enset.inventoryservice.entities.Product;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class InventoryServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(InventoryServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner commandLineRunner(ProductRepo productRepo) {
        return args -> {
            productRepo.save(Product.builder().name("Computer").price(20000).quantity(10).build());
            productRepo.save(Product.builder().name("Printer").price(1000).quantity(3).build());
            productRepo.save(Product.builder().name("IPhone").price(4000).quantity(5).build());
        };
    }
}
