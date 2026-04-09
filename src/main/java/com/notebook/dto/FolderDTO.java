package com.notebook.dto;

import javax.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class FolderDTO {
    private Long id;

    @NotBlank(message = "文件夹名称不能为空")
    private String name;

    private Long parentId;

    private Integer sortOrder;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    private List<FolderDTO> children;

    private Long noteCount;
}
