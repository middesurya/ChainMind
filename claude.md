# ChainMind - AI Development Context

> AI-Powered DeFi Intelligence Platform

## Project Overview

ChainMind democratizes DeFi intelligence using AI, eliminating information asymmetry between institutional players and retail investors. The platform enables natural language queries about protocol risks, whale movements, sentiment analysis, and portfolio optimization.

## Tech Stack

### Frontend
- **Next.js 15** (App Router) - React framework with server components
- **React 19** - Latest React with concurrent features
- **TypeScript 5.3+** - Strict type checking enabled
- **TailwindCSS 3.4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Data visualization
- **wagmi v2 + viem** - Ethereum wallet integration
- **Zustand** - Lightweight state management
- **React Query (TanStack)** - Server state management

### Backend
- **Python 3.12+** - Core backend language
- **FastAPI 0.109+** - Modern async API framework
- **LangChain 0.1+** - LLM orchestration
- **LangGraph** - Multi-agent workflows
- **LlamaIndex** - RAG pipelines
- **SQLAlchemy 2.0** - Async ORM
- **PostgreSQL 15+** - Primary database
- **Redis 7+** - Caching and queues
- **Pinecone** - Vector database

### AI/LLM
- **Claude 3.5 Sonnet** - Primary LLM for agents
- **GPT-4** - Fallback/comparison
- **text-embedding-3-large** - Embeddings model

## Architecture Principles

### Frontend Architecture
```
frontend/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth group routes
│   ├── (dashboard)/       # Dashboard routes
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # Reusable UI primitives
│   ├── features/          # Feature-specific components
│   └── layouts/           # Layout components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
├── stores/                # Zustand stores
├── types/                 # TypeScript types
└── styles/                # Global styles
```

### Backend Architecture
```
backend/
├── app/
│   ├── api/               # API routers
│   │   ├── v1/
│   │   │   ├── chat.py
│   │   │   ├── protocols.py
│   │   │   ├── whales.py
│   │   │   └── portfolio.py
│   │   └── deps.py        # Dependencies
│   ├── agents/            # AI agents
│   ├── core/              # Core configs
│   ├── db/                # Database models
│   ├── services/          # Business logic
│   └── main.py            # FastAPI app
├── tests/                 # Test files
└── alembic/               # DB migrations
```

## Code Standards

### TypeScript/React Guidelines
- Use functional components with hooks
- Prefer `const` over `let`, avoid `var`
- Use TypeScript strict mode
- Implement proper error boundaries
- Use React Server Components where possible
- Avoid `any` types - define proper interfaces
- Use `async/await` over raw promises

### Python Guidelines
- Follow PEP 8 style guide
- Use type hints for all functions
- Async functions where applicable
- Use Pydantic for data validation
- Keep functions small and focused
- Use dependency injection pattern

### Component Patterns
```tsx
// Preferred component structure
interface ComponentProps {
  title: string;
  onAction: () => void;
  children?: React.ReactNode;
}

export function Component({ title, onAction, children }: ComponentProps) {
  // hooks first
  const [state, setState] = useState<string>('');

  // handlers
  const handleClick = useCallback(() => {
    onAction();
  }, [onAction]);

  // render
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">{title}</h2>
      {children}
    </div>
  );
}
```

### Agent Pattern
```python
# Preferred agent structure
class SpecializedAgent:
    """Agent for specific DeFi intelligence task."""

    def __init__(
        self,
        llm: ChatAnthropic,
        retriever: Optional[BaseRetriever] = None
    ):
        self.llm = llm
        self.retriever = retriever
        self._setup_chain()

    def _setup_chain(self) -> None:
        """Initialize the agent chain."""
        pass

    async def analyze(self, query: str) -> AgentResponse:
        """Main entry point for agent."""
        pass
```

## API Design

### RESTful Endpoints
- `GET /api/v1/protocols` - List protocols
- `GET /api/v1/protocols/{id}/risk` - Get risk analysis
- `GET /api/v1/whales/transactions` - Get whale transactions
- `POST /api/v1/chat` - Send chat message
- `GET /api/v1/portfolio/analyze` - Analyze portfolio

### Response Format
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2024-01-01T00:00:00Z",
    "request_id": "uuid"
  }
}
```

### Error Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human readable message",
    "details": { ... }
  }
}
```

## State Management

### Frontend State
- **Server State**: React Query for API data
- **Client State**: Zustand for UI state
- **Form State**: React Hook Form
- **URL State**: Next.js searchParams

### Example Zustand Store
```tsx
interface ChatStore {
  messages: Message[];
  isLoading: boolean;
  addMessage: (message: Message) => void;
  setLoading: (loading: boolean) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  messages: [],
  isLoading: false,
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  setLoading: (loading) => set({ isLoading: loading }),
}));
```

## Styling Guidelines

### TailwindCSS Conventions
- Use design tokens via `tailwind.config.ts`
- Prefer utility classes over custom CSS
- Use `cn()` helper for conditional classes
- Mobile-first responsive design
- Dark mode support with `dark:` variants

### Color Palette
```js
colors: {
  brand: {
    50: '#f0f9ff',
    500: '#3b82f6',
    900: '#1e3a8a',
  },
  accent: {
    green: '#10b981',  // Success/profit
    red: '#ef4444',    // Danger/loss
    yellow: '#f59e0b', // Warning
  }
}
```

## Testing Strategy

### Frontend Testing
- **Unit**: Vitest for utilities
- **Component**: React Testing Library
- **E2E**: Playwright

### Backend Testing
- **Unit**: pytest
- **Integration**: pytest with test database
- **API**: httpx with TestClient

## Security Considerations

- Never expose API keys in frontend
- Validate all user inputs
- Use parameterized queries
- Implement rate limiting
- CORS properly configured
- JWT for authentication
- Encrypt sensitive data

## Performance Guidelines

### Frontend
- Use React Server Components
- Implement code splitting
- Optimize images with next/image
- Use React.memo for expensive components
- Virtualize long lists

### Backend
- Use async/await for I/O
- Implement caching (Redis)
- Use connection pooling
- Batch database queries
- Stream LLM responses

## Git Workflow

### Branch Naming
- `feature/description` - New features
- `fix/description` - Bug fixes
- `refactor/description` - Code refactoring

### Commit Messages
```
type(scope): description

Types: feat, fix, docs, style, refactor, test, chore
Example: feat(chat): add streaming response support
```

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=
```

### Backend (.env)
```
# LLM
ANTHROPIC_API_KEY=
OPENAI_API_KEY=

# Database
DATABASE_URL=postgresql+asyncpg://...
REDIS_URL=redis://localhost:6379

# Vector Store
PINECONE_API_KEY=
PINECONE_ENVIRONMENT=

# Data Sources
ETHERSCAN_API_KEY=
DEFILLAMA_API_KEY=

# Security
SECRET_KEY=
JWT_SECRET=
```

## Development Commands

### Frontend
```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm lint         # Run ESLint
pnpm test         # Run tests
```

### Backend
```bash
uvicorn app.main:app --reload  # Start dev server
pytest                          # Run tests
alembic upgrade head           # Run migrations
```

## Key Features Implementation

### 1. Protocol Risk Scanner
- RAG over audit reports and docs
- Risk scoring (1-10) with explanations
- Real-time contract monitoring

### 2. Whale Intelligence
- Etherscan API integration
- Natural language transaction explanations
- Pattern detection (accumulation, distribution)

### 3. Sentiment Radar
- Twitter API integration
- Narrative detection
- Signal filtering from noise

### 4. Portfolio Analyzer
- Wallet connection via wagmi
- Cross-protocol exposure analysis
- Stress testing scenarios

### 5. Chat Interface
- Streaming responses
- Message history
- Context-aware follow-ups

## Common Patterns

### Error Handling (Frontend)
```tsx
try {
  const data = await fetchData();
} catch (error) {
  if (error instanceof APIError) {
    toast.error(error.message);
  } else {
    toast.error('Something went wrong');
    console.error(error);
  }
}
```

### Error Handling (Backend)
```python
from fastapi import HTTPException

async def get_protocol(protocol_id: str):
    protocol = await db.get(protocol_id)
    if not protocol:
        raise HTTPException(
            status_code=404,
            detail=f"Protocol {protocol_id} not found"
        )
    return protocol
```

## AI Agent Guidelines

### Prompt Engineering
- Be specific about output format
- Include examples in prompts
- Set clear constraints
- Use system messages for persona

### RAG Best Practices
- Chunk documents appropriately (512-1024 tokens)
- Include metadata for filtering
- Use hybrid search (semantic + keyword)
- Implement reranking for quality

### Response Streaming
- Use Server-Sent Events (SSE)
- Stream token by token
- Handle errors gracefully
- Show loading states

## Reviewer Checklist

- [ ] TypeScript types are properly defined
- [ ] No `any` types without justification
- [ ] Error handling is comprehensive
- [ ] Loading states are handled
- [ ] Mobile responsive design
- [ ] Accessibility considerations (a11y)
- [ ] Performance optimizations applied
- [ ] Security best practices followed
- [ ] Tests written for critical paths
- [ ] Documentation updated

---

*This document serves as the AI development context for ChainMind. Keep it updated as the project evolves.*
