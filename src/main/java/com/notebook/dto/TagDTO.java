package com.notebook.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class TagDTO {
    private Long id;
    private String name;
    private String color;
    private LocalDateTime createdAt;
    private Long noteCount;
}
