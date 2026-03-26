import { IUser } from "../interface/user.interface";
import generalRepository from "./general.repository";
import UserModel from "../../models/user.model.ts";
class userRepository extends generalRepository<IUser> {
  constructor() {
    super(UserModel);
  }
}
export default userRepository;
