import { IsString, IsOptional, IsNumber } from 'class-validator';
import { Command, CommandProps } from '@lib/domain/command.base';

export class CreateAccessTokenResponseDto {
  accessToken: string;
  refreshToken: string;
}

/**
 * Создать токен можно 2 способами:
 * - через логин и пароль
 * - через ckey
 */
export class CreateAccessTokenCommand extends Command {
  @IsOptional()
  @IsString()
  readonly login?: string;

  @IsOptional()
  @IsString()
  readonly password?: string;

  @IsOptional()
  @IsString()
  readonly ckey?: string;

  @IsOptional()
  @IsString()
  readonly refreshToken?: string;

  @IsOptional()
  @IsNumber()
  readonly userId?: number;

  @IsString()
  readonly session: string;

  constructor(props: CommandProps<CreateAccessTokenCommand>) {
    super(props);

    this.ckey = props.ckey;
    this.login = props.login;
    this.password = props.password;
    this.refreshToken = props.refreshToken;
    this.userId = props.userId;
    this.session = props.session;
  }
}
