export enum Role {
	LECTURER = "LECTURER",
	STUDENT = "STUDENT",
}

export interface UserPayload {
	sub: string;
	email: string;
	name: string;
	role: Role;
}

export interface AuthTokens {
	accessToken: string;
}

export interface ApiResponse<T> {
	success: boolean;
	message?: string;
	data?: T;
}

export interface ApiErrorResponse {
	success: false;
	message: string;
	error?: string;
	statusCode: number;
}
