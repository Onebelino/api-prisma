import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query, DefaultValuePipe, ParseIntPipe, BadRequestException } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) { }



  @Post()
  create(@Body() body: { title: string; content: string; publishedAt: Date; authorId: number }) {
    return this.postsService.create(body.title, body.content, body.publishedAt, body.authorId);
  }

 @Get()
  findAll(
    @Query('authorId') authorIdString?: string,
    @Query('date') date?: string,
  ) {
    let authorId: number | undefined = undefined;
    if (authorIdString) {
      authorId = parseInt(authorIdString, 10);
      if (isNaN(authorId)) {
        throw new BadRequestException('O parâmetro authorId deve ser um número.');
      }
    }
    return this.postsService.findAll(authorId, date);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.update(+id, updatePostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
