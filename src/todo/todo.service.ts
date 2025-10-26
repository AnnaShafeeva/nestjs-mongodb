import { Injectable } from '@nestjs/common';
import { InjectModel, InjectConnection } from '@nestjs/mongoose';
import { Todo, TodoDocument } from './schemas/todo.schema';
import { Connection, Model } from 'mongoose';
import { CreateTodoDto } from './interfaces/dto/create-todo';

@Injectable()
export class TodoService {
  constructor(
    @InjectModel(Todo.name) private TodoModel: Model<TodoDocument>,
    @InjectConnection() private connection: Connection,
  ) {}

  public create(data: CreateTodoDto): Promise<TodoDocument> {
    const todo = new this.TodoModel(data);
    return todo.save();
  }

  public delete(id: string): Promise<TodoDocument | null> {
    return this.TodoModel.findByIdAndDelete(id);
  }

  public async update(
    id: string,
    data: CreateTodoDto,
  ): Promise<TodoDocument | null> {
    const todo = await this.TodoModel.findById(id).exec();
    if (!todo) return null;
    todo.description = data.description;
    return todo.save();
  }

  public getAll(): Promise<TodoDocument[]> {
    return this.TodoModel.find({}).exec();
  }
}
