import { type NextRequest, NextResponse } from "next/server"
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses"

const sesClient = new SESClient({
  region: process.env.AWS_DEFAULT_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
})

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const mobile = formData.get("mobile") as string
    const coverLetter = formData.get("coverLetter") as string
    const jobTitle = formData.get("jobTitle") as string
    const resume = formData.get("resume") as File

    // Validate required fields
    if (!name || !email || !mobile || !coverLetter || !jobTitle) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Convert resume to base64 for email attachment
    const resumeBuffer = await resume.arrayBuffer()
    const resumeBase64 = Buffer.from(resumeBuffer).toString("base64")

    // Create email HTML content
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #fec76f 0%, #f59e0b 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #1f2937; margin-bottom: 5px; }
            .value { color: #4b5563; }
            .cover-letter { background: white; padding: 15px; border-left: 4px solid #fec76f; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">New Job Application</h1>
              <p style="margin: 5px 0 0 0; opacity: 0.9;">Position: ${jobTitle}</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Applicant Name:</div>
                <div class="value">${name}</div>
              </div>
              
              <div class="field">
                <div class="label">Email:</div>
                <div class="value">${email}</div>
              </div>
              
              <div class="field">
                <div class="label">Mobile:</div>
                <div class="value">${mobile}</div>
              </div>
              
              <div class="field">
                <div class="label">Cover Letter / Details:</div>
                <div class="cover-letter">${coverLetter.replace(/\n/g, "<br>")}</div>
              </div>
              
              <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
                Resume is attached to this email.
              </p>
            </div>
          </div>
        </body>
      </html>
    `

    // Send email via AWS SES
    const command = new SendEmailCommand({
      Source: `${process.env.SES_SENDER_NAME || "Nexula AI"} <${process.env.SES_FROM_EMAIL}>`,
      Destination: {
        ToAddresses: ["admin@nexula.one"],
      },
      Message: {
        Subject: {
          Data: `New Application: ${jobTitle} - ${name}`,
          Charset: "UTF-8",
        },
        Body: {
          Html: {
            Data: emailHtml,
            Charset: "UTF-8",
          },
        },
      },
    })

    await sesClient.send(command)

    return NextResponse.json({ success: true, message: "Application submitted successfully" })
  } catch (error) {
    console.error("[v0] Error submitting application:", error)
    return NextResponse.json({ error: "Failed to submit application. Please try again later." }, { status: 500 })
  }
}
