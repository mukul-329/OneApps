# QuickApps Architecture

## Overview

QuickApps is a unified application launcher that organizes official websites into categories and redirects users to the correct destination. The first version should optimize for clean UX, operational simplicity, and strong DevOps practices.

## Architecture Choice

Use a modular monolith first.

### Why This Is Best

- one deployable app
- simpler local development
- lower operational overhead
- easier CI/CD
- easier learning path for end-to-end DevOps

## Core Modules

### 1. Authentication

Responsibilities:

- user registration
- login
- session management
- role-based access control for admin users

### 2. Catalog

Responsibilities:

- categories
- app listings
- app metadata
- active or inactive status

App fields:

- name
- slug
- description
- logo URL
- official URL
- category ID
- tags
- active status

### 3. Favorites

Responsibilities:

- save favorite apps per user
- fetch favorite apps

### 4. Recent Activity

Responsibilities:

- store redirect history
- show recently opened apps

### 5. Analytics

Responsibilities:

- count clicks
- track category popularity
- expose simple admin metrics

### 6. Admin

Responsibilities:

- create and update categories
- create and update app listings
- deactivate broken or outdated links

## High-Level Flow

1. User logs in
2. User lands on dashboard
3. Dashboard shows categories and featured apps
4. User searches or filters apps
5. User clicks an app card
6. System records recent activity and click analytics
7. User is redirected to the official URL

## Suggested Database Tables

### users

- id
- name
- email
- password_hash or auth_provider_id
- role
- created_at

### categories

- id
- name
- slug
- icon
- created_at

### apps

- id
- name
- slug
- description
- logo_url
- official_url
- category_id
- is_active
- created_at
- updated_at

### favorites

- id
- user_id
- app_id
- created_at

### recent_visits

- id
- user_id
- app_id
- visited_at

### click_events

- id
- user_id nullable
- app_id
- category_id
- clicked_at

## Environments

### Local

- app runs with Docker Compose
- PostgreSQL container

### Staging

- mirrors production configuration
- used for validation

### Production

- managed database
- container deployment
- monitoring and alerting enabled

## CI/CD Design

### Pull Request Pipeline

- install dependencies
- lint
- run tests
- build app
- run container build validation
- run security scan

### Main Branch Pipeline

- build image
- push image
- deploy to staging or production

## Observability

### Metrics

- page load timing
- redirect count
- login success/failure count
- app popularity by category

### Logs

- application logs
- auth logs
- admin action logs

### Alerts

- app unavailable
- database unavailable
- error rate spikes

## Security Basics

- validate redirect URLs from trusted admin-created data only
- protect admin routes with roles
- hash passwords securely if using local auth
- enforce HTTPS in deployed environments
- store secrets outside code

## Recommended V1 Non-Functional Targets

- responsive UI
- page load under 3 seconds on normal connections
- no broken redirects for active apps
- basic auditability for admin changes

## Development Path

### Milestone 1

- scaffold app
- create landing page
- create dashboard page
- add category and app seed data

### Milestone 2

- add auth
- add favorites
- add recent visits

### Milestone 3

- add admin management
- add analytics

### Milestone 4

- dockerize
- add CI/CD
- prepare infra
