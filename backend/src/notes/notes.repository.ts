import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(archived: boolean, categoryId?: number) {
    return this.prisma.note.findMany({
      where: {
        isArchived: archived,
        ...(categoryId ? { categories: { some: { id: categoryId } } } : {}),
      },
      include: { categories: true },
      orderBy: { updatedAt: 'desc' },
    });
  }

  findById(id: number) {
    return this.prisma.note.findUnique({
      where: { id },
      include: { categories: true },
    });
  }

  create(dto: CreateNoteDto) {
    return this.prisma.note.create({
      data: { title: dto.title, content: dto.content ?? '' },
      include: { categories: true },
    });
  }

  update(id: number, dto: UpdateNoteDto) {
    return this.prisma.note.update({
      where: { id },
      data: dto,
      include: { categories: true },
    });
  }

  toggleArchive(id: number, isArchived: boolean) {
    return this.prisma.note.update({
      where: { id },
      data: { isArchived },
      include: { categories: true },
    });
  }

  delete(id: number) {
    return this.prisma.note.delete({ where: { id } });
  }

  addCategory(noteId: number, categoryId: number) {
    return this.prisma.note.update({
      where: { id: noteId },
      data: { categories: { connect: { id: categoryId } } },
      include: { categories: true },
    });
  }

  removeCategory(noteId: number, categoryId: number) {
    return this.prisma.note.update({
      where: { id: noteId },
      data: { categories: { disconnect: { id: categoryId } } },
      include: { categories: true },
    });
  }
}
