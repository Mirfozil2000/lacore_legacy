import { Injectable } from "@nestjs/common";
import { UseApproveCodeCommand } from "./use-approve-code.command";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { OrderRepository } from "@core/domain/repository";
import { ApprovalCodeAlreadyUsed, IncorrectApprovalCode } from "@lib/exception";

@Injectable()
export class UseApproveCodeUseCase {
  constructor(private orderRepo: OrderRepository) {}

  async execute(request: QueryProps<UseApproveCodeCommand>) {
    try {
      const query = new UseApproveCodeCommand({ ...request });
      await query.validate();

      const code = await this.orderRepo.findCodeToApprove(query.approveCodeId);

      if (code.is_used !== false) {
        throw new ApprovalCodeAlreadyUsed({
          message: "cannot_cancel_two_order_code_is_already_used",
        });
      }
      if (
        code.user_id !== query.userId ||
        code.order_with_step_id !== query.orderWithStepId ||
        code.order_without_step_id !== query.orderWithOutStepId ||
        code.code !== query.approveCode
      ) {
        throw new IncorrectApprovalCode({
          message: "cannot_cancel_two_order_code_is_incorrect",
        });
      }
      await this.orderRepo.setApproveCodeUsed(query.approveCodeId);
    } catch (err) {
      classValidatorErrorParser(err, "use_approve_code_use_case");
    }
  }
}
