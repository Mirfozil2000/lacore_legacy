import { StepDbRecordType } from "../step/step.mapper-types";

export type StepProgressDbRecordType = {
  id?: number;
  user_id: number;
  current_step_id: number;
  next_step_id: number;
  user_activity_id?: number;
  CurrentStep?: StepDbRecordType;
  NextStep?: StepDbRecordType;
  UsersPersonalPoints?: {
    id: number;
    user_id: number;
    region_id: number;
    personal_points: number;
    year_month: number;
    created_at: Date;
  };
  year_month?: number;
  is_step_done?: boolean;
  is_in_program?: boolean;
  is_step_bought?: boolean;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date;
};
