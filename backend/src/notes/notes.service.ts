import { Injectable, NotFoundException } from '@nestjs/common';
import { NotesRepository } from './notes.repository';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesService {
  constructor(private readonly repo: NotesRepository) {}

  findAll(archived: boolean, categoryId?: number) {
    return this.repo.findAll(archived, categoryId);
  }

  async findById(id: number) {
    const note = await this.repo.findById(id);
    if (!note) throw new NotFoundException(`Note ${id} not found`);
    return note;
  }

  create(dto: CreateNoteDto) {
    return this.repo.create(dto);
  }

  async update(id: number, dto: UpdateNoteDto) {
    await this.findById(id);
    return this.repo.update(id, dto);
  }

  async toggleArchive(id: number) {
    const note = await this.findById(id);
    return this.repo.toggleArchive(id, !note.isArchived);
  }

  async delete(id: number) {
    await this.findById(id);
    return this.repo.delete(id);
  }

  async addCategory(noteId: number, categoryId: number) {
    await this.findById(noteId);
    return this.repo.addCategory(noteId, categoryId);
  }

  async removeCategory(noteId: number, categoryId: number) {
    await this.findById(noteId);
    return this.repo.removeCategory(noteId, categoryId);
  }
}
