const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

export function json(statusCode, payload) {
  return { statusCode, headers, body: JSON.stringify(payload) };
}

export const preflight = {
  statusCode: 204,
  headers: {
    ...headers,
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  },
  body: '',
};
