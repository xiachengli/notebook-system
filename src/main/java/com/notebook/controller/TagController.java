package com.notebook.controller;

import com.notebook.dto.ApiResponse;
import com.notebook.dto.TagDTO;
import com.notebook.service.TagService;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tags")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TagController {

    private final TagService tagService;

    @GetMapping
    public ApiResponse<List<TagDTO>> getAllTags() {
        return ApiResponse.success(tagService.getAllTags());
    }

    @GetMapping("/{id}")
    public ApiResponse<TagDTO> getTagById(@PathVariable Long id) {
        return ApiResponse.success(tagService.getTagById(id));
    }

    @PostMapping
    public ApiResponse<TagDTO> createTag(@Valid @RequestBody TagDTO dto) {
        return ApiResponse.success(tagService.createTag(dto));
    }

    @PutMapping("/{id}")
    public ApiResponse<TagDTO> updateTag(@PathVariable Long id, @Valid @RequestBody TagDTO dto) {
        return ApiResponse.success(tagService.updateTag(id, dto));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteTag(@PathVariable Long id) {
        tagService.deleteTag(id);
        return ApiResponse.success();
    }
}
