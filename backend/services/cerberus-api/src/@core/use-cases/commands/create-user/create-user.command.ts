import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Command, CommandProps } from '@lib/domain/command.base';

export interface CreateUserResponseDto {
  uid: string;
  accessToken: string;
  refreshToken: string;
}

export class CreateUserCommand extends Command {
  @IsNotEmpty()
  @IsEmail()
  readonly email: string;
  @IsNotEmpty()
  readonly phonenumber: string;
  @IsNotEmpty()
  readonly birthday: string; // YYYY-MM-DD
  @IsNotEmpty()
  readonly name: string;
  @IsNotEmpty()
  readonly surname: string;
  @IsNotEmpty()
  readonly password: string;
  @IsOptional()
  readonly sponsorUid: string;
  @IsNotEmpty()
  @IsString()
  readonly genderSlug: string;
  @IsString()
  readonly session: string;
  @IsNumber()
  regionId?: number;

  constructor(props: CommandProps<CreateUserCommand>) {
    super(props);

    this.name = props.name;
    this.surname = props.surname;
    this.birthday = props.birthday;
    this.phonenumber = props.phonenumber;
    this.email = props.email;

    this.password = props.password;
    this.sponsorUid = props.sponsorUid || null;
    this.genderSlug = props.genderSlug;

    this.session = props.session;

    this.regionId = props.regionId;
  }
}
