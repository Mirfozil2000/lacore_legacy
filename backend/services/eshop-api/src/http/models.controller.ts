import { Controller, Post, Body, Query, HttpCode, Req } from "@nestjs/common";
import type { Request } from "express";
import { modelNameParser } from "./utils";
import { ModelsService } from "./models.service";
import { ExceptionBase, InternalServerErrorException } from "@lib/exception";

type MainHandlerParams = Record<string, Record<string, unknown>>;
type MainHandlerQuery = MainHandlerParams;

@Controller("handler")
export class ModelsController {
  constructor(private modelsService: ModelsService) {}

  @Post()
  @HttpCode(200)
  async mainHandler(
    @Body() params: MainHandlerParams,
    @Query() query: MainHandlerQuery,
    @Req() req: Request
  ) {
    try {
      const preparedQuery = modelNameParser(query.models);
      if (preparedQuery.length === 0) {
        console.log(params, query, req); // для тестов колбека банка
      }

      const models = this.modelsService.prepareModelsFromRequest(
        preparedQuery,
        params
      );

      return await this.modelsService.executeModels({
        models,
        req,
      });
    } catch (err) {
      if (err instanceof ExceptionBase) return err.toBaseHttpErrorResponse();

      return new InternalServerErrorException({
        message: "internal_server_error ",
      }).toBaseHttpErrorResponse();
    }
  }
}
