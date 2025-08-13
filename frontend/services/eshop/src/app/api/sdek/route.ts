import { NextRequest, NextResponse } from "next/server";

const SDEK_LOGIN = process.env.SDEK_LOGIN;
const SDEK_PASSWORD = process.env.SDEK_PASSWORD;
const SDEK_URL = process.env.SDEK_URL;

class CdekService {
  private login: string;
  private secret: string;
  private baseUrl: string;
  private authToken: string | null = null;
  private requestData: Record<string, unknown> = {};

  constructor(login: string, secret: string, baseUrl: string = SDEK_URL || "") {
    this.login = login;
    this.secret = secret;
    this.baseUrl = baseUrl;
  }

  public async process(
    requestData: Record<string, unknown>,
    body: Record<string, unknown>
  ): Promise<unknown> {
    try {
      this.requestData = { ...requestData, ...body };

      if (!this.requestData.action) {
        return this.sendValidationError("Action is required");
      }

      await this.getAuthToken();

      switch (this.requestData.action) {
        case "offices":
          return this.sendResponse(await this.getOffices());
        case "calculate":
          return this.sendResponse(await this.calculate());
        default:
          return this.sendValidationError("Unknown action");
      }
    } catch (err) {
      return {};
    }
  }

  private sendValidationError(message: string): unknown {
    return NextResponse.json(
      {
        message: message,
      },
      {
        status: 400,
      }
    );
  }

  private async getAuthToken(): Promise<void> {
    const result = await this.httpRequest(
      "POST",
      "oauth/token",
      {
        grant_type: "client_credentials",
        client_id: this.login,
        client_secret: this.secret,
      },
      true
    );

    if (!result.access_token) {
      throw new Error("Server not authorized to CDEK API");
    }

    this.authToken = result.access_token;
  }

  private async httpRequest(
    method: "GET" | "POST",
    endPoint: string,
    data: Record<string, unknown>,
    useFormData: boolean = false,
    useJson: boolean = false
  ): Promise<Record<string, string>> {
    let url = `${this.baseUrl}/${endPoint}`;
    const headers: Record<string, string> = {
      Accept: "application/json",
    };

    if (this.authToken) {
      headers["Authorization"] = `Bearer ${this.authToken}`;
    }
    if (useJson) {
      headers["Content-Type"] = "application/json";
    }

    const requestOptions: RequestInit = {
      method,
      headers: {
        ...headers,
      },
    };

    if (useFormData) {
      const formData = new FormData();
      Object.entries(data).forEach(([key, val]) => {
        formData.append(key, val as string);
      });
      requestOptions.body = formData;
    } else if (useJson) {
      requestOptions.body = JSON.stringify(data);
    } else {
      url += `?${new URLSearchParams(
        data as Record<string, string>
      ).toString()}`;
    }

    try {
      const response = await fetch(url, {
        ...requestOptions,
      });

      if (!response.ok) {
        throw response;
      }

      return response.json();
    } catch (error) {
      throw new Error(`HTTP Request failed`);
    }
  }

  private sendResponse(data: Record<string, unknown>): unknown {
    return data;
  }

  protected getOffices(): Promise<Record<string, string>> {
    return this.httpRequest("GET", "deliverypoints", this.requestData);
  }

  protected calculate(): Promise<Record<string, string>> {
    return this.httpRequest(
      "POST",
      "calculator/tarifflist",
      this.requestData,
      false,
      true
    );
  }
}

export async function GET(req: NextRequest) {
  const params: Record<string, string> = {};
  for (const [key, val] of req.nextUrl.searchParams.entries()) {
    params[key] = val;
  }

  const body = {
    ...req.body,
  } as Record<string, unknown>;

  const service = new CdekService(SDEK_LOGIN || "", SDEK_PASSWORD || "");

  const data = await service.process(params, body);

  return NextResponse.json(data, {
    status: 200,
  });
}

export async function POST(req: NextRequest) {
  const params: Record<string, string> = {};
  for (const [key, val] of req.nextUrl.searchParams.entries()) {
    params[key] = val;
  }

  const body = (await req.json()) as Record<string, unknown>;

  const service = new CdekService(SDEK_LOGIN || "", SDEK_PASSWORD || "");

  const data = await service.process(params, body);

  return NextResponse.json(data, {
    status: 200,
  });
}
