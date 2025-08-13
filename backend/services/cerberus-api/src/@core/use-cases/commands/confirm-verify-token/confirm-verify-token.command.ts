import { IsString, IsJWT } from 'class-validator';
import { Command, CommandProps } from '@lib/domain/command.base';

export class ConfirmVerifyTokenResponseDto {
  verify: boolean;
  payload: Record<string, string>;
}

export class ConfirmVerifyTokenCommand extends Command {
  @IsString()
  @IsJWT()
  readonly token: string;

  @IsString()
  readonly sessionId: string;

  constructor(props: CommandProps<ConfirmVerifyTokenCommand>) {
    super(props);

    this.sessionId = props.sessionId;
    this.token = props.token;
  }
}
