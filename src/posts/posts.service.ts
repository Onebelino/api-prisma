import { HttpException, Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Post } from './entities/post.entity';


@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {} // <- injeção de dependência
  
  
  // posts.service.ts
async create(title: string, content: string, publishedAt: Date, authorId: number) {
  
  return this.prisma.post.create({
    data: {
      title,
      content,
      publishedAt,
      author: { connect: { id: authorId } },
    },
  });
}

 async findAll(authorId?: number, date?: string) {
  return this.prisma.post.findMany({
    where: {
      authorId: authorId ? Number(authorId) : undefined,
      publishedAt: date
        ? { gte: new Date(date), lt: new Date(`${date}T23:59:59`) }
        : undefined,
    },
    include: { author: true },
  });
}

  findOne(id: number) {
    return this.prisma.post.findUnique({
      where: { id },
    });
  }

  async update(id: number, data: UpdatePostDto) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) {
      throw new HttpException(`POST_NOT_FOUND`, 404);
    }
    return this.prisma.post.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return `This action removes a #${id} post`;
  }

  
}
