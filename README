<h1 align="center">Home Server Deployment Platform</h1>

<p align="center">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" />
  <img src="https://img.shields.io/badge/Windows_Server-0078D4?style=for-the-badge&logo=windows&logoColor=white" />
  <img src="https://img.shields.io/badge/Ubuntu-E95420?style=for-the-badge&logo=ubuntu&logoColor=white" />
</p>

<p align="center">
  A personal home server turned into an automated deployment platform using GitHub Actions, Docker, Floci, and Cloudflare Zero Trust.
</p>

<p align="center">
  <b>Development → Automated Build → Secure Transfer → Deployment</b>
</p>

---

## Overview

This project explores how to turn a personal Windows laptop into a remotely accessible deployment server.

The idea started from observing the local deployment infrastructure at my workplace. I wanted to build a smaller version of that setup using my own laptops.

The goal is simple: push code from an Ubuntu development machine to GitHub and let GitHub Actions handle testing, building, and deployment to my Windows home server.

## Architecture


### Main Components

| Component | Responsibility |
|---|---|
| Ubuntu | Development environment |
| GitHub | Source code repository |
| GitHub Actions | CI and CD automation |
| Docker | Application containerization |
| Floci ECR | Docker image storage |
| Floci Secrets Manager | Runtime configuration |
| Cloudflare Tunnel | Secure remote connectivity |
| Cloudflare Zero Trust | Access control |
| Windows | Home deployment server |

## Deployment Flow

1. Write code on the Ubuntu development machine.
2. Push changes to the GitHub repository.
3. GitHub Actions runs the application tests.
4. Build a Docker image.
5. Push the image to Floci ECR.
6. Retrieve application configuration from Secrets Manager.
7. Generate the `app.env` file.
8. Transfer `compose.yml` and `app.env` to Windows using SCP.
9. Connect to Windows through SSH and Cloudflare.
10. Pull the latest image and deploy using Docker Compose.

## Secure Connectivity

Cloudflare Tunnel establishes an outbound connection from my Windows server to Cloudflare.

Cloudflare Zero Trust protects private services using Service Token authentication.

Configured routes:

| Service | Destination | Access |
|---|---|---|
| Express API | Port 4000 | Public |
| Floci | Port 4566 | Protected |
| SSH | Port 22 | Protected |

This allows GitHub Actions to reach private services without opening inbound ports on my home router.

## Application Configuration

Docker Compose manages the application container.

```yaml
services:
  backend:
    image: my-node-app:v1
    ports:
      - "4000:3000"
    env_file:
      - app.env
    restart: unless-stopped
```

Application configuration is retrieved separately from Floci Secrets Manager and provided at runtime.

## Public Access

My home server is accessible through a custom domain.

**Application URL:** https://api.jnkarim.me

I registered the `.me` domain using the GitHub Student Developer Pack, which provided a first year domain offer through Namecheap at no cost.

## Tech Stack

| Category | Technology |
|---|---|
| Development | Ubuntu |
| Server | Windows |
| Runtime | Node.js, Express |
| CI and CD | GitHub Actions |
| Containerization | Docker |
| Orchestration | Docker Compose |
| Registry | Floci ECR |
| Secrets | Floci Secrets Manager |
| Networking | Cloudflare Tunnel |
| Security | Cloudflare Zero Trust |
| Remote Access | SSH, SCP |
| Domain | Namecheap, Cloudflare |

## What I Learned

1. Docker images, containers, and Docker Compose.
2. CI and CD workflow design.
3. DNS, ports, and hostname resolution.
4. Cloudflare Tunnel and Zero Trust.
5. SSH key authentication and SCP.
6. Docker registry management.
7. Runtime secrets management.
8. Remote deployment and troubleshooting.


---

<p align="center">
  Built as a hands on learning project.
  <br />
  <b>From a personal laptop to my own deployment platform.</b>
</p>