import { POST } from './route';
import { Resend } from 'resend';

// Mock the Resend module
jest.mock('resend', () => {
  const mResend = {
    emails: {
      send: jest.fn(),
    },
  };
  return { Resend: jest.fn(() => mResend) };
});

const createRequest = (body: Record<string, unknown> | string, headers = new Headers()) => {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers,
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
};

describe('POST /api/contact', () => {
  let resendMock: { emails: { send: jest.Mock } };

  beforeEach(() => {
    jest.clearAllMocks();
    resendMock = new Resend();
  });

  it('should send an email and return 200 on valid delivery', async () => {
    resendMock.emails.send.mockResolvedValueOnce({ data: { id: '123' }, error: null });

    const req = createRequest({
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Test Subject',
      message: 'Hello, this is a test.',
    });

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.message).toBe('Message sent successfully!');
    expect(resendMock.emails.send).toHaveBeenCalledTimes(1);
  });

  it('should return 400 for malformed JSON', async () => {
    const req = createRequest('{ invalid json ');

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error).toBe('Malformed JSON payload.');
  });

  it('should return 400 if fields are missing', async () => {
    const req = createRequest({
      name: 'John Doe',
      // Missing email, subject, message
    });

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error).toBe('All fields are required.');
  });

  it('should return 400 for invalid email', async () => {
    const req = createRequest({
      name: 'John Doe',
      email: 'not-an-email',
      subject: 'Test',
      message: 'Hello',
    });

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error).toBe('Invalid email address.');
  });

  it('should return 500 on provider failure', async () => {
    resendMock.emails.send.mockResolvedValueOnce({ data: null, error: new Error('Provider error') });

    const req = createRequest({
      name: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'Test Subject',
      message: 'Hello',
    });

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(500);
    expect(json.error).toBe('Failed to send message. Please try again later.');
  });

  it('should apply rate limiting', async () => {
    resendMock.emails.send.mockResolvedValue({ data: { id: '123' }, error: null });

    const makeReq = () => createRequest({
      name: 'Rate Limit',
      email: 'limit@example.com',
      subject: 'Test',
      message: 'Test',
    });

    // Make 3 requests (limit)
    await POST(makeReq());
    await POST(makeReq());
    await POST(makeReq());

    // 4th request should fail
    const response = await POST(makeReq());
    const json = await response.json();

    expect(response.status).toBe(429);
    expect(json.error).toBe('Too many requests. Please try again later.');
  });
});
