import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactRateLimiter } from "@/lib/rate-limiter";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Get client IP address from request headers
 * Supports various proxy configurations (Vercel, Cloudflare, etc.)
 */
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const real = request.headers.get("x-real-ip");
  const cfConnecting = request.headers.get("cf-connecting-ip");
  
  if (cfConnecting) return cfConnecting;
  if (forwarded) return forwarded.split(",")[0].trim();
  if (real) return real;
  
  return "unknown";
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting - prevent DDoS attacks
    const clientIP = getClientIP(request);
    const rateLimitResult = contactRateLimiter.checkLimit(clientIP);
    
    if (!rateLimitResult.allowed) {
      const resetTime = rateLimitResult.resetTime 
        ? new Date(rateLimitResult.resetTime).toISOString()
        : "later";
      
      return NextResponse.json(
        { 
          error: "Too many requests. Please try again later.",
          resetTime,
        },
        { 
          status: 429,
          headers: {
            "Retry-After": String(Math.ceil((rateLimitResult.resetTime! - Date.now()) / 1000)),
            "X-RateLimit-Limit": "5",
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": String(rateLimitResult.resetTime),
          }
        }
      );
    }

    const body: ContactFormData = await request.json();
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate name length (at least 2 characters)
    if (name.trim().length < 2) {
      return NextResponse.json(
        { error: "Name must be at least 2 characters long" },
        { status: 400 }
      );
    }

    // Validate subject length (at least 3 characters)
    if (subject.trim().length < 3) {
      return NextResponse.json(
        { error: "Subject must be at least 3 characters long" },
        { status: 400 }
      );
    }

    // Validate message length (at least 10 characters)
    if (message.trim().length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters long" },
        { status: 400 }
      );
    }

    // Sanitize user input by escaping special characters
    const sanitize = (str: string) => str.replace(/[<>&'"]/g, (char) => {
      const escapeChars: { [key: string]: string } = {
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        "'": '&#39;',
        '"': '&quot;',
      };
      return escapeChars[char] || char;
    });

    // Format email content with sanitized input
    const emailContent = `
New Contact Form Submission

From: ${sanitize(name)}
Email: ${sanitize(email)}
Subject: ${sanitize(subject)}

Message:
${sanitize(message)}

---
Sent from Portfolio Contact Form
    `.trim();

    const headers = {
      "X-RateLimit-Limit": "5",
      "X-RateLimit-Remaining": String(rateLimitResult.remaining ?? 0),
    };
    const failure = (status: number) => NextResponse.json(
      { error: "We could not confirm your message was sent. Please email amammustofa@gmail.com directly." },
      { status, headers }
    );
    const key = process.env.RESEND_API_KEY?.trim();
    if (!key) return failure(503);

    try {
      const resend = new Resend(key);
      const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
        to: process.env.CONTACT_EMAIL || 'amammustofa@gmail.com',
        subject: `Contact Form: ${sanitize(subject)}`,
        text: emailContent,
        replyTo: email,
      });
      if (error || !data?.id) return failure(502);
    } catch {
      return failure(502);
    }

    return NextResponse.json({ success: true }, { headers });
  } catch {
    return NextResponse.json(
      {
        error: "An error occurred while sending your message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
