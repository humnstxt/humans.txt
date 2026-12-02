// Spring Boot: serves /humans.txt.
// Or put a static file at src/main/resources/static/humans.txt.
package com.example.humans;

import java.time.LocalDate;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HumansTxtController {

    record Person(String role, String name, String website, String from) {}

    private static final List<Person> TEAM = List.of(
        new Person("Developer", "Alex Doe", "https://alex.example", "Lisbon, Portugal"),
        new Person("Designer", "Sam Rivera", "https://sam.example", "Mexico City, Mexico"));

    // The date the app started (your last deploy).
    private static final String LAST_UPDATE = LocalDate.now(ZoneOffset.UTC).format(DateTimeFormatter.ofPattern("yyyy/MM/dd"));

    @GetMapping(value = "/humans.txt", produces = "text/plain;charset=UTF-8")
    public String humansTxt() {
        StringBuilder b = new StringBuilder("/* TEAM */\n\n");
        for (Person p : TEAM) {
            b.append("\t").append(p.role()).append(": ").append(p.name()).append("\n")
             .append("\tWebsite: ").append(p.website()).append("\n")
             .append("\tFrom: ").append(p.from()).append("\n\n");
        }
        b.append("/* SITE */\n\n\tLast update: ").append(LAST_UPDATE)
         .append("\n\tLanguage: English\n\tComponents: Spring Boot\n");
        return b.toString();
    }
}
