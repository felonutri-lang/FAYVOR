import { Request } from "express";

interface IRequest extends Request {
  file?: any;
  validatedBody?: any;
  validatedParams?: any;
  validatedQuery?: any;
  type?: string;
  language?:string
}

export { IRequest };
