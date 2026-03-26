import { Schema } from "mongoose";
export interface IGeneralRepository<T> {
  createOne(payload: T): Promise<T>;
  findOne(query: object): Promise<T | null>;
  findById(_id: string | Schema.Types.ObjectId): Promise<T | null>;
  delete(_id: string | Schema.Types.ObjectId): Promise<T | null>;
  updateOne(query: object,payload: Partial<T>): Promise<T | null>;
  countDocuments(query: object): Promise<number>;
}
