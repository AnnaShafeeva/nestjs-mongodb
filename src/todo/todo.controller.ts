import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { TodoDocument } from './schemas/todo.schema';
import { TodoService } from './todo.service';
import type { CreateTodoDto } from './interfaces/dto/create-todo';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoServise: TodoService) {}

  @Post()
  public create(@Body() body: CreateTodoDto): Promise<TodoDocument> {
    return this.todoServise.create(body);
  }

  @Get()
  public getAll(): Promise<TodoDocument[]> {
    return this.todoServise.getAll();
  }

  @Delete(':id')
  public delete(@Param('id') id: string): Promise<TodoDocument | null> {
    return this.todoServise.delete(id);
  }

  @Put(':id')
  public update(
    @Param('id') id: string,
    @Body() body: CreateTodoDto,
  ): Promise<TodoDocument | null> {
    return this.todoServise.update(id, body);
  }
}
