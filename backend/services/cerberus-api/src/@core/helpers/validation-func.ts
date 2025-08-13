import { ValuesObject } from '@lib/domain/vo.base';
import { Guard } from '@lib/guard';
import { isEmail, isDate, isNumber, isInt } from 'class-validator';

export function isValidEmail(_email = ''): boolean {
  if (typeof _email !== 'string') return false;

  return isEmail(_email);
}

export function isValidPhoneNumber(_phoneNumber: string): boolean {
  const phoneNumber = String(_phoneNumber).replace(/\s/g, '').trim();

  if (phoneNumber.length !== 11) return false;
  if (!phoneNumber.startsWith('79')) return false;
  if (!Number.isInteger(parseInt(phoneNumber, 10))) return false;

  const code = parseInt(phoneNumber.slice(0, 4), 10);
  if (code < 7900 || code > 7999) return false;

  return true;
}

export function isValidDate(_date: unknown = ''): boolean {
  return isDate(_date);
}

export function isValidId(_id: unknown = ''): boolean {
  if (!isNumber(_id)) return false;
  if (!Number.isFinite(_id)) return false;
  if (!Number.isSafeInteger(_id)) return false;
  if (!isInt(_id)) return false;

  if (_id <= 0) return false;

  return true;
}

export function isValidVO(vo: ValuesObject<any>): boolean {
  if (Guard.isEmpty(vo)) return false;
  if (!(vo instanceof ValuesObject)) return false;
  if (vo.id === undefined) return false;

  return true;
}
