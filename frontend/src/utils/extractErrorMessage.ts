import axios from 'axios';

export function extractErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) return 'Something went wrong';

  if (!error.response) return 'Connection error, please try again';

  const status = error.response.status;
  const backendMessage = error.response.data?.message;

  if (status === 409 || status === 400) {
    return Array.isArray(backendMessage)
      ? backendMessage[0]
      : backendMessage ?? 'Something went wrong';
  }
  if (status === 404) return 'Item not found';

  return 'Something went wrong';
}
