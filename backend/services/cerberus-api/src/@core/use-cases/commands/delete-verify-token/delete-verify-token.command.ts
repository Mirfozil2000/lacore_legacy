import { IsNotEmpty, IsJWT } from 'class-validator';
import { Command, CommandProps } from '@lib/domain/command.base';

export class DeleteVerifyTokenCommand extends Command {
  @IsNotEmpty()
  @IsJWT()
  readonly token: string;

  constructor(props: CommandProps<DeleteVerifyTokenCommand>) {
    super(props);

    this.token = props.token;
  }
}
