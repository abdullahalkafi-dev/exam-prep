import { TUserRole } from '../app/modules/user/user.interface.js';

export interface TAuthUser {
  userId: string;
  username: string;
  role: TUserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: TAuthUser;
    }
  }
}
