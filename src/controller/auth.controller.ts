import { IRequest } from "../../types/response.util";
import { tryCatchAsync } from "../../utils/try_catch.util";
import { IUser } from "../interface/user.interface";

class AuthController {
    constructor() {
    }

    register = tryCatchAsync((req: IRequest, res: Response) => {
        const payload = req.validatedBody as IUser;
             

    })



}

export default AuthController;