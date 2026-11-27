/**
 * @jest-environment node
 */
import { POST } from "./route";
import { Resend } from "resend";

// Mock the Resend module
jest.mock("resend", () => {
  const mResend = {
    emails: {
      send: jest.fn(),
    },
  };
  return { Resend: jest.fn(() => mResend) };
});

const createRequest = (
  body: Record<string, unknown> | string,
  headers = new Headers({ "x-real-ip": "203.0.113.10" })
) => {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
};

describe("POST /api/contact", () => {
  let resendMock: { emails: { send: jest.Mock } };
  let ipCounter = 1;

  const uniqueIpHeaders = () =>
    new Headers({ "x-real-ip": `198.51.100.${ipCounter++}` });

  beforeEach(() => {
    jest.clearAllMocks();
    resendMock = new Resend() as unknown as { emails: { send: jest.Mock } };
  });

  it("should send an email and return 200 on valid delivery", async () => {
    resendMock.emails.send.mockResolvedValueOnce({
      data: { id: "123" },
      error: null,
    });

    const req = createRequest(
      {
        name: "Kwame Mensah",
        email: "kwame@example.com",
        subject: "Test Subject",
        message: "Hello, this is a test.",
      },
      uniqueIpHeaders()
    );

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.message).toBe("Message sent successfully!");
    expect(resendMock.emails.send).toHaveBeenCalledTimes(1);
  });

  it("should escape HTML/XSS payloads and strip CRLF from subject", async () => {
    resendMock.emails.send.mockResolvedValueOnce({
      data: { id: "456" },
      error: null,
    });

    const req = createRequest(
      {
        name: "<script>alert(1)</script> Ama",
        email: "ama@example.com",
        subject: "Tour\r\nBcc: attacker@evil.com",
        message: 'Line 1\n<img src=x onerror="steal()">',
      },
      uniqueIpHeaders()
    );

    const response = await POST(req);
    expect(response.status).toBe(200);

    const payload = resendMock.emails.send.mock.calls[0][0];
    expect(payload.subject).toBe(
      "New Contact Form Submission: Tour Bcc: attacker@evil.com"
    );
    expect(payload.html).not.toContain("<script>");
    expect(payload.html).not.toContain("<img");
    expect(payload.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt; Ama");
    expect(payload.html).toContain(
      "Line 1<br/>&lt;img src=x onerror=&quot;steal()&quot;&gt;"
    );
  });

  it("should return 400 for malformed JSON", async () => {
    const req = createRequest("{ invalid json ", uniqueIpHeaders());

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error).toBe("Malformed JSON payload.");
  });

  it("should return 400 if fields are missing or non-string", async () => {
    const req = createRequest(
      {
        name: "Kwame Mensah",
        email: "kwame@example.com",
        subject: ["array"],
        message: 123,
      },
      uniqueIpHeaders()
    );

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error).toBe("All fields are required.");
  });

  it("should return 400 for oversized fields", async () => {
    const req = createRequest(
      {
        name: "Kwame Mensah",
        email: "kwame@example.com",
        subject: "General Inquiry",
        message: "x".repeat(4001),
      },
      uniqueIpHeaders()
    );

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error).toBe(
      "One or more fields exceed the allowed character limit."
    );
  });

  it("should return 400 for invalid email", async () => {
    const req = createRequest(
      {
        name: "Kwame Mensah",
        email: "not-an-email",
        subject: "Test",
        message: "Hello",
      },
      uniqueIpHeaders()
    );

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error).toBe("Invalid email address.");
  });

  it("should return 500 on provider failure", async () => {
    resendMock.emails.send.mockResolvedValueOnce({
      data: null,
      error: new Error("Provider error"),
    });

    const req = createRequest(
      {
        name: "Abena Mensah",
        email: "abena@example.com",
        subject: "Test Subject",
        message: "Hello",
      },
      uniqueIpHeaders()
    );

    const response = await POST(req);
    const json = await response.json();

    expect(response.status).toBe(500);
    expect(json.error).toBe("Failed to send message. Please try again later.");
  });

  it("should apply rate limiting", async () => {
    resendMock.emails.send.mockResolvedValue({
      data: { id: "123" },
      error: null,
    });

    const fixedHeaders = new Headers({ "x-real-ip": "198.51.100.250" });
    const makeReq = () =>
      createRequest(
        {
          name: "Rate Limit",
          email: "limit@example.com",
          subject: "Test",
          message: "Test",
        },
        fixedHeaders
      );

    await POST(makeReq());
    await POST(makeReq());
    await POST(makeReq());

    const response = await POST(makeReq());
    const json = await response.json();

    expect(response.status).toBe(429);
    expect(json.error).toBe("Too many requests. Please try again later.");
  });
});
