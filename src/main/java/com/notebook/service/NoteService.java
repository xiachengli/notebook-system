package com.notebook.service;

import com.notebook.dto.NoteDTO;
import com.notebook.dto.SearchRequest;
import com.notebook.dto.TagDTO;
import com.notebook.entity.Folder;
import com.notebook.entity.Note;
import com.notebook.entity.Tag;
import com.notebook.repository.FolderRepository;
import com.notebook.repository.NoteRepository;
import com.notebook.repository.TagRepository;
import javax.persistence.criteria.Join;
import javax.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;
    private final FolderRepository folderRepository;
    private final TagRepository tagRepository;

    @Transactional(readOnly = true)
    public List<NoteDTO> getAllNotes() {
        List<Note> notes = noteRepository.findByDeletedFalseOrderByIsPinnedDescUpdatedAtDesc();
        return notes.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<NoteDTO> getNotesByFolder(Long folderId) {
        List<Note> notes = noteRepository.findByDeletedFalseAndFolderIdOrderByIsPinnedDescSortOrderAscUpdatedAtDesc(folderId);
        return notes.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<NoteDTO> getStarredNotes() {
        return noteRepository.findByDeletedFalseAndIsStarredTrueOrderByUpdatedAtDesc()
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<NoteDTO> getPinnedNotes() {
        return noteRepository.findByDeletedFalseAndIsPinnedTrueOrderBySortOrderAsc()
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<NoteDTO> getDeletedNotes() {
        return noteRepository.findByDeletedTrueOrderByUpdatedAtDesc()
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public NoteDTO getNoteById(Long id) {
        Note note = noteRepository.findByIdWithTags(id)
                .orElseThrow(() -> new RuntimeException("笔记不存在"));
        return convertToDTO(note);
    }

    @Transactional
    public NoteDTO createNote(NoteDTO dto) {
        Note note = new Note();
        BeanUtils.copyProperties(dto, note, "tags", "folderId");
        note.setDeleted(false);

        if (dto.getFolderId() != null) {
            Folder folder = folderRepository.findByIdAndDeletedFalse(dto.getFolderId())
                    .orElseThrow(() -> new RuntimeException("文件夹不存在"));
            note.setFolder(folder);
        }

        // 处理标签
        if (dto.getTagNames() != null && !dto.getTagNames().isEmpty()) {
            Set<Tag> tags = dto.getTagNames().stream()
                    .map(this::getOrCreateTag)
                    .collect(Collectors.toSet());
            note.setTags(tags);
        }

        note = noteRepository.save(note);
        return convertToDTO(note);
    }

    @Transactional
    public NoteDTO updateNote(Long id, NoteDTO dto) {
        Note note = noteRepository.findByIdWithTags(id)
                .orElseThrow(() -> new RuntimeException("笔记不存在"));

        BeanUtils.copyProperties(dto, note, "id", "tags", "folderId", "createdAt", "deleted");

        if (dto.getFolderId() != null) {
            Folder folder = folderRepository.findByIdAndDeletedFalse(dto.getFolderId())
                    .orElseThrow(() -> new RuntimeException("文件夹不存在"));
            note.setFolder(folder);
        }

        // 更新标签
        if (dto.getTagNames() != null) {
            Set<Tag> tags = dto.getTagNames().stream()
                    .map(this::getOrCreateTag)
                    .collect(Collectors.toSet());
            note.setTags(tags);
        }

        note = noteRepository.save(note);
        return convertToDTO(note);
    }

    @Transactional
    public void deleteNote(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("笔记不存在"));
        note.setDeleted(true);
        noteRepository.save(note);
    }

    @Transactional
    public void restoreNote(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("笔记不存在"));
        note.setDeleted(false);
        noteRepository.save(note);
    }

    @Transactional
    public void permanentDelete(Long id) {
        noteRepository.deleteById(id);
    }

    @Transactional
    public NoteDTO toggleStar(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("笔记不存在"));
        note.setIsStarred(!note.getIsStarred());
        note = noteRepository.save(note);
        return convertToDTO(note);
    }

    @Transactional
    public NoteDTO togglePin(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("笔记不存在"));
        note.setIsPinned(!note.getIsPinned());
        note = noteRepository.save(note);
        return convertToDTO(note);
    }

    @Transactional
    public NoteDTO moveToFolder(Long noteId, Long folderId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("笔记不存在"));
        Folder folder = folderRepository.findByIdAndDeletedFalse(folderId)
                .orElseThrow(() -> new RuntimeException("文件夹不存在"));
        note.setFolder(folder);
        note = noteRepository.save(note);
        return convertToDTO(note);
    }

    @Transactional(readOnly = true)
    public List<NoteDTO> searchNotes(SearchRequest request) {
        Specification<Note> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.equal(root.get("deleted"), false));

            if (StringUtils.hasText(request.getKeyword())) {
                String keyword = "%" + request.getKeyword().toLowerCase() + "%";
                Predicate titleMatch = cb.like(cb.lower(root.get("title")), keyword);
                Predicate contentMatch = cb.like(cb.lower(root.get("content")), keyword);
                predicates.add(cb.or(titleMatch, contentMatch));
            }

            if (request.getFolderId() != null) {
                predicates.add(cb.equal(root.get("folder").get("id"), request.getFolderId()));
            }

            if (request.getTagIds() != null && !request.getTagIds().isEmpty()) {
                Join<Note, Tag> tagJoin = root.join("tags");
                predicates.add(tagJoin.get("id").in(request.getTagIds()));
            }

            if (request.getStartDate() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("createdAt"), request.getStartDate()));
            }

            if (request.getEndDate() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("createdAt"), request.getEndDate()));
            }

            if (Boolean.TRUE.equals(request.getOnlyStarred())) {
                predicates.add(cb.equal(root.get("isStarred"), true));
            }

            if (Boolean.TRUE.equals(request.getOnlyPinned())) {
                predicates.add(cb.equal(root.get("isPinned"), true));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return noteRepository.findAll(spec).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<NoteDTO> quickSearch(String keyword) {
        if (!StringUtils.hasText(keyword)) {
            return new ArrayList<>();
        }
        return noteRepository.searchByKeyword(keyword)
                .stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    private Tag getOrCreateTag(String name) {
        return tagRepository.findByName(name)
                .orElseGet(() -> {
                    Tag tag = new Tag();
                    tag.setName(name);
                    return tagRepository.save(tag);
                });
    }

    private NoteDTO convertToDTO(Note note) {
        NoteDTO dto = new NoteDTO();
        BeanUtils.copyProperties(note, dto);
        if (note.getFolder() != null) {
            dto.setFolderId(note.getFolder().getId());
            dto.setFolderName(note.getFolder().getName());
        }
        if (note.getTags() != null) {
            dto.setTags(note.getTags().stream().map(this::convertTagToDTO).collect(Collectors.toSet()));
            dto.setTagNames(note.getTags().stream().map(Tag::getName).collect(Collectors.toList()));
        }
        return dto;
    }

    private TagDTO convertTagToDTO(Tag tag) {
        TagDTO dto = new TagDTO();
        BeanUtils.copyProperties(tag, dto);
        return dto;
    }
}
