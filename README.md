# PlanCost - Group Activity Planning App

PlanCost is a comprehensive web application that helps groups plan activities, coordinate schedules, and estimate costs. Built with Next.js, TypeScript, and an in-memory database for easy development.

## Features

### 4 Main Entry Points

1. **Cost Estimate Only** - Get instant cost breakdowns for activities using AI-powered shopping list generation
2. **Time Poll Only** - Create time polls similar to WhenToMeet for finding optimal meeting times
3. **Find Ideas by Budget** - Discover activities within your budget using AI suggestions
4. **Plan Everything Together** - Complete planning workflow with activities, time coordination, and cost estimation

### Key Capabilities

- 🤖 **AI-Powered Suggestions** - OpenAI integration for activity ideas and shopping lists
- 💰 **Smart Cost Estimation** - Local pricing database with location-based adjustments
- 📅 **Time Coordination** - Visual time slot selection and voting
- 🔗 **Shareable Links** - Generate unique links for group participation
- 📱 **Mobile-First Design** - Responsive UI built with Tailwind CSS
- 🗳️ **Group Voting** - Participants can vote on activities and time preferences

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, In-memory database (development)
- **AI Integration**: OpenAI API for activity suggestions and cost estimation
- **Database**: In-memory storage for easy development (replace with PostgreSQL/MySQL for production)

## Getting Started

### Prerequisites

- Node.js 18+ 
- OpenAI API key

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd plancost
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit `.env.local` and add your OpenAI API key:
\`\`\`
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Database Setup

The application currently uses an in-memory database for development purposes. Data includes:

- Events and activities storage
- Time slot management  
- Voting system
- Local pricing data for cost estimation

**⚠️ Note**: Data will be lost when the server restarts. For production, replace the in-memory database in `lib/database.ts` with a persistent solution like PostgreSQL, MySQL, or MongoDB.

## Project Structure

\`\`\`
plancost/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── cost-estimate/     # Cost estimation page
│   ├── time-poll/         # Time polling page
│   ├── find-ideas/        # Budget-based activity finder
│   ├── plan-together/     # Complete planning workflow
│   └── event/[id]/        # Event participation pages
├── lib/                   # Utility libraries
│   ├── ai-service.ts      # OpenAI integration
│   ├── database.ts        # In-memory database operations
│   └── pricing-service.ts # Cost calculation logic
├── components/ui/         # Reusable UI components
└── scripts/              # Database scripts
\`\`\`

## API Endpoints

- `POST /api/cost-estimate` - Generate cost breakdown for activities
- `POST /api/time-poll` - Create time polling events
- `POST /api/find-ideas` - Get AI-powered activity suggestions
- `POST /api/plan-together` - Create comprehensive planning events
- `GET /api/event/[id]` - Retrieve event data
- `POST /api/event/[id]/vote` - Submit participant votes

## Production Database Setup

To use a persistent database in production, replace the in-memory implementation in `lib/database.ts` with your preferred database solution:

### PostgreSQL with Prisma
\`\`\`bash
npm install prisma @prisma/client pg @types/pg
npx prisma init
\`\`\`

### MySQL with Drizzle
\`\`\`bash
npm install drizzle-orm mysql2 @types/mysql2
\`\`\`

### MongoDB with Mongoose
\`\`\`bash
npm install mongoose @types/mongoose
\`\`\`

Update the database functions in `lib/database.ts` to use your chosen database adapter.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `OPENAI_API_KEY`
   - `NEXT_PUBLIC_BASE_URL`
   - Database connection string (if using external database)
4. Deploy

### Other Platforms

The app can be deployed on any platform that supports Next.js:
- Railway
- Render  
- Fly.io
- Heroku

Make sure to:
- Set the `OPENAI_API_KEY` environment variable
- Update `NEXT_PUBLIC_BASE_URL` to your production domain
- Configure a persistent database for production use

## Usage Examples

### Cost Estimation
1. Enter activity name (e.g., "Birthday party")
2. Specify number of people and location
3. Choose budget level (cheap/medium/premium)
4. Get detailed cost breakdown with shopping list
5. Share read-only link with group

### Time Polling
1. Create event with title
2. Add multiple time slot options
3. Share link with participants
4. Participants vote on available times
5. View results with vote counts

### Activity Planning
1. Set budget per person and group size
2. Get AI-suggested activities within budget
3. Start time poll for chosen activity
4. Coordinate final plans with group

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For issues and questions:
1. Check the GitHub issues page
2. Create a new issue with detailed description
3. Include steps to reproduce any bugs

---

Built with ❤️ using Next.js and OpenAI
