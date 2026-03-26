import { Model, PopulateOptions, Schema } from "mongoose";
import { IGeneralRepository } from "./interfaces/IGeneralRepository.interface";
interface IFindOptions {
  populate?: string | PopulateOptions | PopulateOptions[];
  [key: string]: any;
}
class GeneralRepository<T> implements IGeneralRepository<T> {
  private model: Model<T>;

  constructor(model: Model<T>) {
    this.model = model;
  }

  // Utility function to handle query operations and populate
  private applyQueryOptions = (
    operation: any,
    options: IFindOptions = {}
  ): any => {
    // Apply additional query options
    operation = Object.keys(options).reduce(
      (op, flag) =>
        typeof op[flag] === "function" ? op[flag](options[flag]) : op,
      operation
    );

    // Apply populate if provided
    if (options.populate) {
      const populateOption =
        typeof options.populate === "string"
          ? { path: options.populate }
          : options.populate;
      operation = operation.populate(populateOption);
    }

    return operation;
  };

  createOne = async (payload: T): Promise<T> => {
    return this.model.create(payload);
  };
  createMany = async (payload: T[]): Promise<T[]> => {
    return this.model.insertMany(payload);
  };
  findOne = async (
    query: object,
    options: IFindOptions = {}
  ): Promise<T | null> => {
    let operation = this.model.findOne(query);
    operation = this.applyQueryOptions(operation, options);
    return operation.exec();
  };
  findById = async (
    _id: Schema.Types.ObjectId | string,
    options: IFindOptions = {}
  ): Promise<T | null> => {
    let operation = this.model.findById(_id);
    operation = this.applyQueryOptions(operation, options);
    return operation.exec();
  };
  update = async (
    _id: Schema.Types.ObjectId | string,
    payload: Partial<T>,
    options: IFindOptions = {}
  ): Promise<T | null> => {
    let operation = this.model.findByIdAndUpdate(
      _id,
      { $set: payload },
      { new: true } // Return the updated document
    );
    operation = this.applyQueryOptions(operation, options);
    return operation.exec();
  };
  delete = async (_id: Schema.Types.ObjectId | string): Promise<T | null> => {
    const operation = this.model.findByIdAndDelete(_id);
    return operation.exec();
  };
  updateOne = async (query: object, payload: Partial<T>): Promise<T | null> => {
    return this.model
      .findOneAndUpdate(
        query,
        { $set: payload },
        { new: true, upsert: true } // Creates a new document if not found
      )
      .exec();
  };
  countDocuments = async (query: object): Promise<number> => {
    return this.model.countDocuments(query);
  };
  find = async (query: object, options: IFindOptions = {}): Promise<T[]> => {
    let operation = this.model.find(query);
    operation = this.applyQueryOptions(operation, options);
    return operation.exec();
  };
}
export default GeneralRepository;
