# Work Scheduler - Automated Work Distribution System

A comprehensive web application for automating work assignment and distribution to associates with scheduled recurring tasks.

## Features

### 1. **Dashboard**
- Real-time overview of system metrics
- Active associates count
- Scheduled automations status
- Pending tasks tracking
- Upcoming scheduled tasks preview

### 2. **Associates Management**
- Add, view, and manage team members
- Track associate details (name, email, department)
- Active/inactive status management
- Quick associate lookup

### 3. **Automated Schedules**
- Create recurring work assignments
- Multiple frequency options:
  - Daily
  - Weekly
  - Bi-weekly
  - Monthly
- Set specific execution times
- Assign tasks to multiple associates
- Pause/resume schedules
- Track next scheduled run

### 4. **Task Management**
- Create one-time or manual work assignments
- Set due dates and priorities
- Assign to multiple associates
- Track task status (pending, sent, completed)
- Send tasks immediately or schedule for later

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Deployment**: Vercel

## How It Works

1. **Add Associates**: Register team members with their contact information
2. **Create Schedules**: Set up automated recurring work assignments
3. **Assign Work**: The system automatically sends work to associates based on schedules
4. **Track Progress**: Monitor task completion and upcoming assignments
5. **Manage Flexibly**: Pause, edit, or delete schedules as needed

## Use Cases

- Weekly report submissions
- Daily standup summaries
- Monthly review processes
- Recurring compliance tasks
- Automated project updates
- Scheduled quality checks

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deployed on Vercel with automatic CI/CD from main branch.

## Future Enhancements

- Email/SMS notifications
- Calendar integrations
- Task templates library
- Performance analytics
- Multi-team support
- Custom workflow builders
