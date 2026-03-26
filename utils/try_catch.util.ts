import { NextFunction } from "express";
import { IRequest } from "../types/response.util";

export const tryCatchAsync = (fn: Function) =>
    (req: IRequest, res: Response, next: NextFunction) =>
        Promise.resolve(fn(req, res, next).catch(next));