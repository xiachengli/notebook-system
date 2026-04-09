package com.notebook.dto;

import com.notebook.entity.Note;
import javax.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

@Data
public class NoteDTO {
    private Long id;

    @NotBlank(message = "标题不能为空")
    private String title;

    private String content;

    private Note.ContentType contentType = Note.ContentType.MARKDOWN;

    private Long folderId;

    private String folderName;

    private Set<TagDTO> tags;

    private List<String> tagNames;

    private Boolean isStarred = false;

    private Boolean isPinned = false;

    private Integer sortOrder = 0;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
