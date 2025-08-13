import { Command, CommandProps } from '@lib/domain/command.base';

export class CreateVerifyTokenResponseDto {
  token: string;
}

export class CreateVerifyTokenCommand extends Command {
  readonly payload: Record<string, unknown>;

  constructor(props: CommandProps<CreateVerifyTokenCommand>) {
    super(props);

    this.payload = props.payload;
  }
}
