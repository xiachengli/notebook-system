package com.notebook.service;

import com.notebook.dto.TagDTO;
import com.notebook.entity.Tag;
import com.notebook.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TagService {

    private final TagRepository tagRepository;

    @Transactional(readOnly = true)
    public List<TagDTO> getAllTags() {
        return tagRepository.findAllByOrderByNameAsc().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public TagDTO getTagById(Long id) {
        Tag tag = tagRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("标签不存在"));
        return convertToDTO(tag);
    }

    @Transactional
    public TagDTO createTag(TagDTO dto) {
        tagRepository.findByName(dto.getName()).ifPresent(t -> {
            throw new RuntimeException("标签已存在");
        });
        Tag tag = new Tag();
        BeanUtils.copyProperties(dto, tag);
        tag = tagRepository.save(tag);
        return convertToDTO(tag);
    }

    @Transactional
    public TagDTO updateTag(Long id, TagDTO dto) {
        Tag tag = tagRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("标签不存在"));
        tag.setName(dto.getName());
        tag.setColor(dto.getColor());
        tag = tagRepository.save(tag);
        return convertToDTO(tag);
    }

    @Transactional
    public void deleteTag(Long id) {
        tagRepository.deleteById(id);
    }

    private TagDTO convertToDTO(Tag tag) {
        TagDTO dto = new TagDTO();
        BeanUtils.copyProperties(tag, dto);
        dto.setNoteCount(tagRepository.countNotesByTagId(tag.getId()));
        return dto;
    }
}
