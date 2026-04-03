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

    const data = await response.json();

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

    const data = await response.json();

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

    const data = await response.json();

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

    const data = await response.json();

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

    const data = await response.json();

    res.status(response.status).json(data);
  };
}
