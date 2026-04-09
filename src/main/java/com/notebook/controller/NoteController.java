package com.notebook.controller;

import com.notebook.dto.ApiResponse;
import com.notebook.dto.NoteDTO;
import com.notebook.dto.SearchRequest;
import com.notebook.service.NoteService;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NoteController {

    private final NoteService noteService;

    @GetMapping
    public ApiResponse<List<NoteDTO>> getAllNotes() {
        return ApiResponse.success(noteService.getAllNotes());
    }

    @GetMapping("/folder/{folderId}")
    public ApiResponse<List<NoteDTO>> getNotesByFolder(@PathVariable Long folderId) {
        return ApiResponse.success(noteService.getNotesByFolder(folderId));
    }

    @GetMapping("/starred")
    public ApiResponse<List<NoteDTO>> getStarredNotes() {
        return ApiResponse.success(noteService.getStarredNotes());
    }

    @GetMapping("/pinned")
    public ApiResponse<List<NoteDTO>> getPinnedNotes() {
        return ApiResponse.success(noteService.getPinnedNotes());
    }

    @GetMapping("/trash")
    public ApiResponse<List<NoteDTO>> getDeletedNotes() {
        return ApiResponse.success(noteService.getDeletedNotes());
    }

    @GetMapping("/{id}")
    public ApiResponse<NoteDTO> getNoteById(@PathVariable Long id) {
        return ApiResponse.success(noteService.getNoteById(id));
    }

    @PostMapping
    public ApiResponse<NoteDTO> createNote(@Valid @RequestBody NoteDTO dto) {
        return ApiResponse.success(noteService.createNote(dto));
    }

    @PutMapping("/{id}")
    public ApiResponse<NoteDTO> updateNote(@PathVariable Long id, @Valid @RequestBody NoteDTO dto) {
        return ApiResponse.success(noteService.updateNote(id, dto));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteNote(@PathVariable Long id) {
        noteService.deleteNote(id);
        return ApiResponse.success();
    }

    @PostMapping("/{id}/restore")
    public ApiResponse<Void> restoreNote(@PathVariable Long id) {
        noteService.restoreNote(id);
        return ApiResponse.success();
    }

    @DeleteMapping("/{id}/permanent")
    public ApiResponse<Void> permanentDelete(@PathVariable Long id) {
        noteService.permanentDelete(id);
        return ApiResponse.success();
    }

    @PostMapping("/{id}/star")
    public ApiResponse<NoteDTO> toggleStar(@PathVariable Long id) {
        return ApiResponse.success(noteService.toggleStar(id));
    }

    @PostMapping("/{id}/pin")
    public ApiResponse<NoteDTO> togglePin(@PathVariable Long id) {
        return ApiResponse.success(noteService.togglePin(id));
    }

    @PostMapping("/{id}/move")
    public ApiResponse<NoteDTO> moveToFolder(@PathVariable Long id, @RequestParam Long folderId) {
        return ApiResponse.success(noteService.moveToFolder(id, folderId));
    }

    @PostMapping("/search")
    public ApiResponse<List<NoteDTO>> searchNotes(@RequestBody SearchRequest request) {
        return ApiResponse.success(noteService.searchNotes(request));
    }

    @GetMapping("/search")
    public ApiResponse<List<NoteDTO>> quickSearch(@RequestParam String keyword) {
        return ApiResponse.success(noteService.quickSearch(keyword));
    }
}
