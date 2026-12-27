# Vinayak Sales

Next.js website for an industrial stockist in Indore. The app includes 92 product pages, a searchable catalogue, a featured product explorer, stock ranges and an on-site enquiry form.

## Run locally

Use Node.js 22. Run `npm ci` and `npm run dev`. Run `npm run check` for strict type checking and the catalogue and enquiry tests. Run `npm run build` to build the production app.

## Project structure

- `app/` contains the Next.js routes, metadata and shared plain CSS.
- `components/` contains a folder per component. For example, `components/Hero/` contains `Hero.tsx` and `Hero.css`. Each component imports its own styles.
- `lib/` contains typed catalogue data, enquiry validation and AWS integrations.
- `test/` contains the TypeScript tests.

Local development saves each enquiry as a reference-named JSON file under `.enquiries/`. This directory is ignored by Git and sits outside the public web root. Local enquiries are available as files and do not send email.

## Deploy on AWS Amplify

Connect `sanidhya290/VSales` and its `main` branch as a Next.js server-rendered app. Keep the included `amplify.yml` when using the Amplify Hosting console. The enquiry endpoint requires a Node.js runtime. Check account allowances for [Amplify](https://aws.amazon.com/amplify/pricing/), [DynamoDB](https://aws.amazon.com/dynamodb/pricing/) and [SES](https://aws.amazon.com/ses/pricing/) before provisioning.

1. In one backend region, create a DynamoDB table named `VinayakSalesEnquiries` with a string partition key named `id`. For a low-volume deployment using DynamoDB's provisioned free allowance, start with 1 read and 1 write capacity unit, with auto scaling disabled. Use an authorized AWS account to view enquiries.
2. In Amazon SES, create an **Email address** identity for `rupesh.neema@gmail.com` in that same region. Open the verification link in that mailbox. The app sends only to the business, so a verified address can serve as both sender and recipient in the SES sandbox. A customer's address goes into `Reply-To` when provided.
3. Attach an Amplify SSR compute role to the production branch. Grant it `dynamodb:PutItem` on the enquiries table ARN and `ses:SendEmail` on the verified SES identity ARN. The AWS SDK uses the compute role's temporary credentials.
4. Set the application environment variables below and redeploy. Set `SITE_URL` once you know the public HTTPS URL, then redeploy to publish canonical URLs and the sitemap.

| Variable | Value |
| --- | --- |
| `ENQUIRY_TABLE` | `VinayakSalesEnquiries` |
| `ENQUIRY_AWS_REGION` | The region used by both the table and SES identity |
| `ENQUIRY_EMAIL_FROM` | `rupesh.neema@gmail.com` |
| `ENQUIRY_EMAIL_TO` | `rupesh.neema@gmail.com` |
| `SITE_URL` | The public HTTPS origin |

Submit a sample enquiry with test details after deployment. Confirm the same reference appears in the form confirmation, DynamoDB and the Gmail message. A successful form confirmation means the enquiry was saved. If email fails, the enquiry stays in DynamoDB and the server logs its reference. After verification, submit `/sitemap.xml` to Google Search Console.
