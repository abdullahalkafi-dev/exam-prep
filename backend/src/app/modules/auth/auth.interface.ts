import { TUserRole } from '../user/user.interface.js';

export interface ILoginPayload {
  username: string;
  password: string;
}

export interface IAuthUserResponse {
  _id: string;
  username: string;
  role: TUserRole;
  displayName?: string;
}

export interface ILoginResponse {
  user: IAuthUserResponse;
  token: string;
}
