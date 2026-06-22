import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CategoriesRepository } from './categories.repository';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly repo: CategoriesRepository) {}

  findAll() {
    return this.repo.findAll();
  }

  async create(dto: CreateCategoryDto) {
    try {
      return await this.repo.create(dto);
    } catch {
      throw new ConflictException(`Category "${dto.name}" already exists`);
    }
  }

  async delete(id: number) {
    const category = await this.repo.findById(id);
    if (!category) throw new NotFoundException(`Category ${id} not found`);
    return this.repo.delete(id);
  }
}
