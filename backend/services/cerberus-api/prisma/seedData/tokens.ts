import * as jwt from 'jsonwebtoken';
import { nanoid } from 'nanoid';

// такой же как в .env
const TOKEN_SECRET = 'secret_token';

export const tokens = [
  {
    uid: nanoid(16),
  },
  {
    uid: nanoid(16),
  },
  {
    uid: nanoid(16),
  },
  {
    uid: nanoid(16),
  },
].map((elem) => ({
  ...elem,
  token: jwt.sign({ phonenumber: '79091234567', uid: elem.uid }, TOKEN_SECRET, {
    algorithm: 'HS256',
    expiresIn: '1w',
  }),
}));
