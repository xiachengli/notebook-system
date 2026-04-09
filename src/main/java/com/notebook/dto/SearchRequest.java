package com.notebook.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class SearchRequest {
    private String keyword;
    private List<Long> tagIds;
    private Long folderId;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Boolean onlyStarred;
    private Boolean onlyPinned;
}
