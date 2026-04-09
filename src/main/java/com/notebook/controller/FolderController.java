package com.notebook.controller;

import com.notebook.dto.ApiResponse;
import com.notebook.dto.FolderDTO;
import com.notebook.service.FolderService;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/folders")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class FolderController {

    private final FolderService folderService;

    @GetMapping("/tree")
    public ApiResponse<List<FolderDTO>> getFolderTree() {
        return ApiResponse.success(folderService.getFolderTree());
    }

    @GetMapping
    public ApiResponse<List<FolderDTO>> getAllFolders() {
        return ApiResponse.success(folderService.getAllFolders());
    }

    @GetMapping("/{id}")
    public ApiResponse<FolderDTO> getFolderById(@PathVariable Long id) {
        return ApiResponse.success(folderService.getFolderById(id));
    }

    @PostMapping
    public ApiResponse<FolderDTO> createFolder(@Valid @RequestBody FolderDTO dto) {
        return ApiResponse.success(folderService.createFolder(dto));
    }

    @PutMapping("/{id}")
    public ApiResponse<FolderDTO> updateFolder(@PathVariable Long id, @Valid @RequestBody FolderDTO dto) {
        return ApiResponse.success(folderService.updateFolder(id, dto));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteFolder(@PathVariable Long id) {
        folderService.deleteFolder(id);
        return ApiResponse.success();
    }
}
