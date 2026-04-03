import type { Request, Response } from "express";
import { env } from "../../config/env";

const buildAuthHeaders = (req: Request): HeadersInit => {
  const headers: Record<string, string> = {};

  if (typeof req.headers.authorization === "string") {
    headers.Authorization = req.headers.authorization;
  }

  if (typeof req.headers.cookie === "string") {
    headers.Cookie = req.headers.cookie;
  }

  return headers;
};

const parseUpstreamResponse = async (
  response: globalThis.Response,
): Promise<unknown> => {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const bodyText = await response.text();

  return {
    success: false,
    error: "UpstreamServiceError",
    message:
      bodyText.trim().length > 0
        ? bodyText
        : `Upstream service returned ${response.status}`,
    statusCode: response.status,
  };
};

export class CoursesController {
  list = async (req: Request, res: Response): Promise<void> => {
    const url = new URL(`${env.COURSES_SERVICE_URL}/v1/courses/`);

    if (req.query) {
      Object.entries(req.query).forEach(([key, value]) => {
        url.searchParams.append(key, value as string);
      });
    }

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: buildAuthHeaders(req),
    });

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };

  get = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}`,
      {
        method: "GET",
        headers: buildAuthHeaders(req),
      },
    );

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };

  myEnrollments = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/enrollments/me`,
      {
        method: "GET",
        headers: buildAuthHeaders(req),
      },
    );

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };

  enroll = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}/enroll`,
      {
        method: "POST",
        headers: buildAuthHeaders(req),
      },
    );

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };

  drop = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}/enroll`,
      {
        method: "DELETE",
        headers: buildAuthHeaders(req),
      },
    );

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };

  courseEnrollments = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}/enrollments`,
      {
        method: "GET",
        headers: buildAuthHeaders(req),
      },
    );

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };

  create = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(`${env.COURSES_SERVICE_URL}/v1/courses/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...buildAuthHeaders(req),
      },
      body: JSON.stringify(req.body),
    });

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...buildAuthHeaders(req),
        },
        body: JSON.stringify(req.body),
      },
    );

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}`,
      {
        method: "DELETE",
        headers: buildAuthHeaders(req),
      },
    );

    const data = await parseUpstreamResponse(response);

    res.status(response.status).json(data);
  };
}
