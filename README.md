# ChatsWrap

<p align="center">
  <strong>A shared space for classroom conversations, stories, meetings, and polls.</strong>
</p>

ChatsWrap is a responsive classroom community web app built with Node.js and browser APIs. This repository contains a working prototype and sales preview. It is **not** a production-ready, multi-school service.

> [!IMPORTANT]
> Checkout and subscription trials are not active. Do not use this preview with real student data or present billing as available.

## Contents

- [Overview](#overview)
- [Product status](#product-status)
- [Features](#features)
- [How it works](#how-it-works)
- [Run locally](#run-locally)
- [Sign-in and OTP delivery](#sign-in-and-otp-delivery)
- [Docker deployment](#docker-deployment)
- [Architecture and limitations](#architecture-and-limitations)
- [Requirements before school launch](#requirements-before-school-launch)
- [Checks](#checks)
- [Contributing](#contributing)
- [License](#license)

## Overview

| Item | Details |
|---|---|
| Product | Responsive classroom community web app |
| Runtime | Node.js 20 or later |
| Runtime dependencies | Node.js standard library; no runtime package installation required |
| Local persistence | `data/store.json` |
| Sign-in | Gmail or phone number with one-time passcode (OTP) |
| OTP providers | Resend for email; Twilio for SMS |
| Payments | Not implemented |
| Intended market | Schools in India |
| Deployment shape | One Node.js app instance |

## Product status

The app is a working prototype with a product preview. The table separates available functionality from planned commercial features.

| Capability | Status | Notes |
|---|---|---|
| Classroom communication | Available in prototype | Groups, membership, messaging, and private replies |
| Stories, meetings, and polls | Available in prototype | Classroom activity features |
| OTP sign-in | Development and provider-configured modes | Local mode displays a development code; real delivery requires configuration |
| Local data persistence | Available | Stored in `data/store.json` |
| Docker deployment | Available for a single instance | Persistent volume required |
| School tenant isolation | Not implemented | Do not onboard multiple schools with real data |
| Subscription checkout | Not implemented | Razorpay is a planned provider only |
| Trial signup | Not active | No trial authorization or billing flow is available |
| Production privacy certification | Not claimed | Schools must review applicable requirements |

## Features

### Classroom communication

- Create classroom groups, invite members, and manage group membership with admin controls.
- Send group messages and one-to-one messages.
- Reply privately to a group message while retaining its original-message context.
- View delivery and read indicators.
- Attach photos, camera captures, and documents. Individual attachments are limited to 2 MB.
- Use a searchable Unicode emoji picker with skin tones and device keyboard access, plus built-in stickers and image stickers from the device.
- Keep the chat anchored to the viewport while message history, classmates, and classroom details scroll independently.

### Classroom activities

- Share personal stories and admin-posted classroom stories. Stories expire after 24 hours.
- Schedule meetings with optional validated external links.
- Create classroom polls with server-enforced voting rules.
- Play shared classroom nature trivia.

ChatsWrap does not host video calls. Meeting links, when used, point to external services.

### Personalization and access

- Sign in with phone or Gmail OTP.
- Verify contact changes, manage profiles and sessions, and sign out.
- Customize chat backgrounds with gradients or an image.
- Choose system, light, or dark appearance modes.
- Use responsive mobile navigation and system-native fonts.
- Check service health at `/api/health`.

## How it works

### Application flow

```mermaid
flowchart LR
    Person[Teacher or classroom member] --> UI[ChatsWrap web app]
    UI -->|HTTP API requests| App[Node.js server]
    App --> Store[(Local JSON store)]
    App --> OTP{OTP delivery mode}
    OTP -->|Local development| Dev[Development code shown in app]
    OTP -->|Configured deployment| Email[Resend email]
    OTP -->|Configured deployment| SMS[Twilio SMS]
    Email --> Person
    SMS --> Person
```

In local development, no email or SMS is sent; the development code is shown in the app. In a deployed configuration, the selected provider delivers the code. The OTP is not included in the server response. Codes expire after ten minutes, and requests and verification attempts are rate-limited.

### Request and data path

```mermaid
sequenceDiagram
    actor Member
    participant Browser as Browser app
    participant Server as Node.js server
    participant Data as data/store.json

    Member->>Browser: Use a classroom feature
    Browser->>Server: Send API request
    Server->>Server: Validate request and permissions
    Server->>Data: Read or write local data
    Data-->>Server: Return stored data
    Server-->>Browser: Return result
    Browser-->>Member: Update the interface
```

## Run locally

### Prerequisites

| Requirement | Version or detail |
|---|---|
| Node.js | 20 or later |
| Package installation | Not required for runtime |
| Port | `3000` by default |

### Start the app

```sh
npm start
```

Then open [http://localhost:3000](http://localhost:3000). The development server binds to this computer only.

### Try the prototype

1. Choose Gmail or phone sign-in to view a clearly labeled development code in the app. No message is sent in local development.
2. Or choose **Continue with sample classroom** to open Maya Chen’s sample account.
3. To join a sample classroom, use one of these invite codes:

| Classroom | Invite code |
|---|---|
| Biology · Period 3 | `BIO3-MOSS` |
| Art Club | `ART-PAINT` |
| Study Squad | `STUDY-42` |

The server creates `data/store.json` with sample content on first run. Back up this file to preserve local data.

## Sign-in and OTP delivery

For a deployed server, configure at least one real OTP provider. Without a provider, delivery returns a setup error. Sample sign-in is disabled in production.

### Email with Resend

1. Create a Resend API key and verify a sending domain.
2. Configure the environment variables below.
3. Email sign-in currently accepts Gmail addresses only.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API credential |
| `OTP_FROM_EMAIL` | Verified sender address |

Example sender value:

```env
OTP_FROM_EMAIL=ChatsWrap <login@yourdomain.com>
```

### Phone with Twilio

Configure a Twilio Messaging Service, then set:

| Variable | Purpose |
|---|---|
| `TWILIO_ACCOUNT_SID` | Twilio account identifier |
| `TWILIO_AUTH_TOKEN` | Twilio credential |
| `TWILIO_MESSAGING_SERVICE_SID` | Messaging Service identifier |

Twilio account configuration and destination-country rules may affect delivery.

## Docker deployment

### Configuration

1. Install Docker with Compose support.
2. Copy `.env.example` to `.env`.
3. Set `OTP_PEPPER` to a unique, long random secret. Do not use an example value.
4. Configure at least one real OTP provider as described in [Sign-in and OTP delivery](#sign-in-and-otp-delivery).
5. Start the app:

```sh
docker compose up --build -d
```

| Setting | Default | Description |
|---|---:|---|
| App port | `3000` | Set `PORT` in `.env` to change the host port |
| Data volume | `chatswrap-data` | Persistent Compose volume for app data |
| App instances | `1` | The backend is designed to run as a single instance |

Use an HTTPS-terminating platform and preserve the persistent volume when redeploying. **Do not scale this backend horizontally.**

## Architecture and limitations

```mermaid
flowchart TB
    subgraph Current[Current prototype]
        Browser[Browser client] --> Node[Single Node.js process]
        Node --> JSON[(Local JSON file)]
        Node --> Providers[Optional OTP providers]
    end

    subgraph NotReady[Not yet ready for a multi-school launch]
        Tenants[School accounts and tenant isolation]
        DB[Transactional database]
        Billing[Razorpay subscriptions and verified webhooks]
        Ops[Backups, monitoring, and retention controls]
        Tenants --> DB --> Billing --> Ops
    end

    Current -. launch work required .-> NotReady
```

| Current design | Consequence |
|---|---|
| All data stored in a local JSON file | Not suitable for transactional or high-volume multi-school use |
| One Node.js process | Do not run multiple app instances |
| No school or tenant ownership model | Groups and memberships are not isolated by customer |
| Attachments stored inline in JSON, up to 2 MB | Storage approach is not suitable for real student data or scale |
| No billing integration | No active checkout, subscription, or trial flow |

This is a prototype, not a commercial multi-school service. Do not use it with real student data.

## Product and billing plan

| Decision | Planned offer | Current state |
|---|---|---|
| Region | India | Selected |
| Billing unit | Per classroom | Rates are quote-based and not configured |
| Billing term | Monthly or annual | Not available in checkout |
| Trial | One 14-day trial per school | Not active |
| Payment provider | Razorpay Subscriptions | Selected; no integration or credentials configured |
| Trial authorization | Payment authorization at signup; first charge after the trial | Not implemented |
| Sales contact | To be supplied | Not configured |

Do not present the planned trial or payment terms as active. Approved rates and a real sales contact are needed before publishing an offer to prospective customers.

## Requirements before school launch

The following work is **not implemented** and is required before onboarding schools or accepting payments:

| Priority area | Required work |
|---|---|
| School tenancy | Add school accounts, school-admin onboarding, and tenant-level data isolation |
| Persistence | Replace JSON-file storage with a transactional database |
| Billing | Implement server-created Razorpay subscriptions, signature-verified webhooks, and subscription lifecycle handling |
| Operations | Add backups, monitoring, and a documented data-retention policy |
| Privacy | Review school privacy, consent, and retention requirements |
| Commercial setup | Approve classroom rates and configure a real sales contact |

The project does not claim regulatory certification. Each school must review its own requirements before use.

## Checks

Run the source syntax checks with:

```sh
npm run check
```

## Contributing

Contributions should preserve the prototype’s documented limits and avoid describing planned capabilities as production-ready. Before proposing deployment or data-handling changes, update this README to reflect the actual implementation.

## License

No license information was included in the supplied README. Add the project’s chosen license here before distributing or reusing the code publicly.
