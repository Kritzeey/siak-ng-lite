import type { Request, Response } from "express";
import { env } from "../../config/env";

export class CoursesController {
  list = async (req: Request, res: Response): Promise<void> => {
    const auth = req.headers.authorization;

    if (!auth) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const url = new URL(`${env.COURSES_SERVICE_URL}/v1/courses/`);

    if (req.query) {
      Object.entries(req.query).forEach(([key, value]) => {
        url.searchParams.append(key, value as string);
      });
    }

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: { authorization: auth },
    });

    const data = await response.json();

    res.status(response.status).json(data);
  };

  get = async (req: Request, res: Response): Promise<void> => {
    const auth = req.headers.authorization;

    if (!auth) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}`,
      {
        method: "GET",
        headers: { authorization: auth },
      },
    );

    const data = await response.json();

    res.status(response.status).json(data);
  };

  create = async (req: Request, res: Response): Promise<void> => {
    const auth = req.headers.authorization;

    if (!auth) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const response = await fetch(`${env.COURSES_SERVICE_URL}/v1/courses/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: auth,
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();

    res.status(response.status).json(data);
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const auth = req.headers.authorization;

    if (!auth) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          authorization: auth,
        },
        body: JSON.stringify(req.body),
      },
    );

    const data = await response.json();

    res.status(response.status).json(data);
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const auth = req.headers.authorization;

    if (!auth) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const response = await fetch(
      `${env.COURSES_SERVICE_URL}/v1/courses/${req.params.id}`,
      {
        method: "DELETE",
        headers: { authorization: auth },
      },
    );

    const data = await response.json();

    res.status(response.status).json(data);
  };
}
