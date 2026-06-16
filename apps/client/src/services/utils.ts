export type EndpointData<
	T extends (...args: never[]) => Promise<{ data: unknown }>,
> = NonNullable<Awaited<ReturnType<T>>['data']>;

export type EndpointError<
	T extends (...args: never[]) => Promise<{ error: { value: unknown } | null }>,
> = Awaited<ReturnType<T>> extends { error: { value: infer ErrorValue } | null }
	? ErrorValue
	: unknown;

export type EndpointParams<T extends (...args: never[]) => unknown> =
	Parameters<T> extends [infer First, ...unknown[]] ? First : undefined;

export type EndpointBody<T extends (...args: never[]) => unknown> = NonNullable<
	EndpointParams<T>
>;

export type EndpointQuery<T extends (...args: never[]) => unknown> =
	NonNullable<EndpointParams<T>> extends { query?: infer Query }
		? Query
		: Record<string, unknown>;

export type EndpointChild<T> = T extends (params: infer _Params) => infer Child
	? Child
	: never;

export const toErrorMessage = (error: unknown, fallbackMessage: string): string => {
	if (typeof error === 'string' && error.length > 0) {
		return error;
	}

	if (error && typeof error === 'object') {
		const { message, error: nestedError } = error as {
			error?: unknown;
			message?: unknown;
		};

		if (typeof message === 'string' && message.length > 0) {
			return message;
		}

		if (typeof nestedError === 'string' && nestedError.length > 0) {
			return nestedError;
		}
	}

	return fallbackMessage;
};

export const ensureData = <TData>(
	response: {
		data: unknown;
		error: { value: unknown } | null;
	},
	fallbackMessage: string,
): TData => {
	if (response.error) {
		throw new Error(toErrorMessage(response.error.value, fallbackMessage));
	}

	if (response.data !== null && response.data !== undefined) {
		return response.data as TData;
	}

	throw new Error(fallbackMessage);
};

export const assertNoError = <
	TResponse extends {
		error: { value: unknown } | null;
	},
>(
	response: TResponse,
	fallbackMessage: string,
): void => {
	if (!response.error) {
		return;
	}

	throw new Error(toErrorMessage(response.error.value, fallbackMessage));
};
