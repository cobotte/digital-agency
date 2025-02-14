import { defineEventHandler, readBody, createError, getRequestIP } from 'h3'

// In-memory rate limiting store: mapping of IP to list of request timestamps
const rateLimitStore = new Map<string, number[]>()
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 3

// Simple HTML escaping helper to sanitize inputs and block XSS
const escapeHtml = (str: string): string => {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

// Regex pattern for standard email validation
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const now = Date.now()

  // 1. Rate Limiting Check
  let clientHistory = rateLimitStore.get(ip) || []
  
  // Clean up timestamps older than the rate limit window
  clientHistory = clientHistory.filter(timestamp => now - timestamp < RATE_LIMIT_WINDOW_MS)
  
  if (clientHistory.length >= MAX_REQUESTS_PER_WINDOW) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too Many Requests',
      message: 'Submission limit reached. Please wait 10 minutes before trying again.'
    })
  }

  // Update client history in store
  clientHistory.push(now)
  rateLimitStore.set(ip, clientHistory)

  // 2. Read and Validate Request Body
  const body = await readBody(event).catch(() => null)
  if (!body) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Request payload is empty or invalid.'
    })
  }

  const { name, email, brief } = body

  // Ensure all fields are present and are strings
  if (
    typeof name !== 'string' || 
    typeof email !== 'string' || 
    typeof brief !== 'string'
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'All fields (name, email, brief) must be strings.'
    })
  }

  // Validate Name Length
  const trimmedName = name.trim()
  if (trimmedName.length < 2 || trimmedName.length > 80) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Name must be between 2 and 80 characters long.'
    })
  }

  // Validate Email Structure
  const trimmedEmail = email.trim()
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Please provide a valid email address.'
    })
  }

  // Validate Brief Length
  const trimmedBrief = brief.trim()
  if (trimmedBrief.length < 10 || trimmedBrief.length > 2000) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Project brief outline must be between 10 and 2000 characters long.'
    })
  }

  // 3. Sanitize Inputs
  const sanitizedName = escapeHtml(trimmedName)
  const sanitizedEmail = escapeHtml(trimmedEmail)
  const sanitizedBrief = escapeHtml(trimmedBrief)

  // Log submission internally (in production, this would write to database or send alert email)
  console.log(`[API Contact] New secure submission from ${ip}:`, {
    name: sanitizedName,
    email: sanitizedEmail,
    briefLength: sanitizedBrief.length
  })

  // Return success message
  return {
    success: true,
    message: 'Project brief submitted securely.'
  }
})
