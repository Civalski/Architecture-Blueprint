import type { WingTemplate } from '@/domain/types/CheckupNode';

export type PresetLevel = 'basic' | 'intermediate' | 'advanced' | 'rest-api' | 'saas-fullstack' | 'ecommerce' | 'mobile-app' | 'landing-page' | 'microservices';

export type PresetCategory = 'level' | 'project-type';

export interface CheckupPreset {
  id: PresetLevel;
  label: string;
  description: string;
  tagline: string;
  icon: string;
  color: string;
  gradient: string;
  category: PresetCategory;
  recommendedFor: string[];
  wings: WingTemplate[];
}

// ═══════════════════════════════════════════════════════════
// BASIC ITEMS PER WING
// ═══════════════════════════════════════════════════════════

const basicArchitectureItems = [
  { id: 'b-arch-folders', title: 'Estrutura de pastas organizada', hint: 'src/, public/, config/, docs/', priority: 'HIGH' as const },
  { id: 'b-arch-separation', title: 'Separação client/server', hint: 'Frontend e Backend em diretórios distintos', priority: 'HIGH' as const },
  { id: 'b-arch-env', title: 'Variáveis de ambiente (.env)', hint: 'Arquivo .env + .env.example', priority: 'HIGH' as const },
  { id: 'b-arch-readme', title: 'README.md completo', hint: 'Instalação, uso e scripts documentados', priority: 'MEDIUM' as const },
  { id: 'b-arch-gitignore', title: '.gitignore configurado', hint: 'node_modules, .env, dist, etc.', priority: 'HIGH' as const },
];

const basicSecurityItems = [
  { id: 'b-sec-auth', title: 'Autenticação básica', hint: 'Login/senha com hash (bcrypt)', priority: 'CRITICAL' as const },
  { id: 'b-sec-https', title: 'HTTPS habilitado', hint: 'Certificado SSL em produção', priority: 'HIGH' as const },
  { id: 'b-sec-cors', title: 'CORS configurado', hint: 'Origens permitidas definidas', priority: 'HIGH' as const },
  { id: 'b-sec-input-validation', title: 'Validação de inputs', hint: 'Zod, Yup ou joi para validação', priority: 'HIGH' as const },
  { id: 'b-sec-sql-injection', title: 'Proteção SQL Injection', hint: 'Usar ORM ou queries parametrizadas', priority: 'CRITICAL' as const },
];

const basicDatabaseItems = [
  { id: 'b-db-schema', title: 'Schema definido', hint: 'Prisma, TypeORM, Drizzle ou similar', priority: 'CRITICAL' as const },
  { id: 'b-db-migrations', title: 'Migrations configuradas', hint: 'Versionamento do banco de dados', priority: 'HIGH' as const },
  { id: 'b-db-relations', title: 'Relações bem definidas', hint: '1:1, 1:N, N:N com constraints', priority: 'HIGH' as const },
  { id: 'b-db-seed', title: 'Seeds de desenvolvimento', hint: 'Dados iniciais para dev/teste', priority: 'MEDIUM' as const },
];

const basicFrontendItems = [
  { id: 'b-fe-routing', title: 'Roteamento configurado', hint: 'React Router ou Next.js App Router', priority: 'HIGH' as const },
  { id: 'b-fe-responsive', title: 'Design responsivo', hint: 'Mobile-first, breakpoints definidos', priority: 'HIGH' as const },
  { id: 'b-fe-state', title: 'Gerenciamento de estado básico', hint: 'useState/useContext ou Zustand', priority: 'HIGH' as const },
  { id: 'b-fe-forms', title: 'Formulários com validação', hint: 'React Hook Form, validação client-side', priority: 'MEDIUM' as const },
  { id: 'b-fe-loading', title: 'Loading states', hint: 'Spinners ou skeletons nas requisições', priority: 'MEDIUM' as const },
];

const basicPerformanceItems = [
  { id: 'b-perf-pagination', title: 'Paginação nas listagens', hint: 'Offset ou cursor-based pagination', priority: 'HIGH' as const },
  { id: 'b-perf-compress', title: 'Compressão (gzip)', hint: 'Middleware de compressão habilitado', priority: 'MEDIUM' as const },
  { id: 'b-perf-lazy', title: 'Lazy loading de imagens', hint: 'loading="lazy" ou Intersection Observer', priority: 'LOW' as const },
];

// ═══════════════════════════════════════════════════════════
// INTERMEDIATE EXTRA ITEMS (adicionados ao básico)
// ═══════════════════════════════════════════════════════════

const intermediateArchitectureItems = [
  { id: 'i-arch-modules', title: 'Sistema modular/features', hint: 'Separação por módulos de negócio', priority: 'HIGH' as const },
  { id: 'i-arch-error', title: 'Tratamento global de erros', hint: 'Error boundaries, middlewares catch-all', priority: 'HIGH' as const },
  { id: 'i-arch-logging', title: 'Sistema de logging', hint: 'Winston, Pino ou Morgan estruturado', priority: 'MEDIUM' as const },
  { id: 'i-arch-di', title: 'Injeção de dependência', hint: 'tsyringe, InversifyJS ou container manual', priority: 'MEDIUM' as const },
  { id: 'i-arch-dto', title: 'DTOs e serialização', hint: 'Data Transfer Objects para API', priority: 'MEDIUM' as const },
  { id: 'i-arch-folder-advanced', title: 'Estrutura por camadas', hint: 'controllers/ → services/ → repositories/', priority: 'HIGH' as const },
];

const intermediateSecurityItems = [
  { id: 'i-sec-jwt', title: 'JWT com refresh token', hint: 'Access token curto + refresh token rotativo', priority: 'CRITICAL' as const },
  { id: 'i-sec-rbac', title: 'Controle de acesso (RBAC)', hint: 'Roles: admin, editor, viewer, etc.', priority: 'HIGH' as const },
  { id: 'i-sec-rate-limit', title: 'Rate limiting', hint: 'express-rate-limit, limitar por IP/user', priority: 'HIGH' as const },
  { id: 'i-sec-helmet', title: 'Headers de segurança', hint: 'Helmet.js: CSP, X-Frame-Options, HSTS', priority: 'HIGH' as const },
  { id: 'i-sec-xss', title: 'Proteção contra XSS', hint: 'Sanitização de HTML, políticas CSP', priority: 'HIGH' as const },
  { id: 'i-sec-encrypt', title: 'Criptografia de dados sensíveis', hint: 'AES-256 para dados, bcrypt para senhas', priority: 'HIGH' as const },
];

const intermediateDatabaseItems = [
  { id: 'i-db-indexes', title: 'Índices otimizados', hint: 'Índices em colunas frequentemente filtradas', priority: 'HIGH' as const },
  { id: 'i-db-soft-delete', title: 'Soft delete implementado', hint: 'deletedAt ao invés de DELETE físico', priority: 'MEDIUM' as const },
  { id: 'i-db-backup', title: 'Estratégia de backup', hint: 'Backup automatizado, point-in-time recovery', priority: 'HIGH' as const },
  { id: 'i-db-transactions', title: 'Transações em operações críticas', hint: 'BEGIN/COMMIT/ROLLBACK para consistência', priority: 'HIGH' as const },
  { id: 'i-db-connection-pool', title: 'Connection pooling', hint: 'Pool de conexões configurado (PgBouncer, etc.)', priority: 'MEDIUM' as const },
];

const intermediateFrontendItems = [
  { id: 'i-fe-design-system', title: 'Design System básico', hint: 'Tokens de cor, tipografia, componentes base', priority: 'MEDIUM' as const },
  { id: 'i-fe-a11y', title: 'Acessibilidade (a11y)', hint: 'ARIA labels, contraste, navegação por teclado', priority: 'MEDIUM' as const },
  { id: 'i-fe-error-boundary', title: 'Error Boundaries', hint: 'Fallback UI para erros do React', priority: 'MEDIUM' as const },
  { id: 'i-fe-skeleton', title: 'Skeleton screens', hint: 'Componentes skeleton para carregamento', priority: 'LOW' as const },
  { id: 'i-fe-toast', title: 'Sistema de notificações/toast', hint: 'Feedback visual de ações do usuário', priority: 'MEDIUM' as const },
];

const intermediatePerformanceItems = [
  { id: 'i-perf-cache', title: 'Cache de respostas (Redis)', hint: 'Redis ou Memcached para APIs frequentes', priority: 'HIGH' as const },
  { id: 'i-perf-query-opt', title: 'Queries otimizadas (N+1)', hint: 'Include/join, DataLoader, select fields', priority: 'HIGH' as const },
  { id: 'i-perf-cdn', title: 'CDN para assets estáticos', hint: 'CloudFront, Cloudflare ou Vercel Edge', priority: 'MEDIUM' as const },
  { id: 'i-perf-debounce', title: 'Debounce/throttle em eventos', hint: 'Inputs de busca, scroll, resize', priority: 'MEDIUM' as const },
  { id: 'i-perf-bundle', title: 'Bundle size otimizado', hint: 'Tree shaking, code splitting, dynamic imports', priority: 'MEDIUM' as const },
];

// ═══════════════════════════════════════════════════════════
// INTERMEDIATE NEW WINGS
// ═══════════════════════════════════════════════════════════

const intermediateTestingItems = [
  { id: 'i-test-unit', title: 'Testes unitários', hint: 'Jest, Vitest para funções e services', priority: 'HIGH' as const },
  { id: 'i-test-integration', title: 'Testes de integração', hint: 'Testar endpoints/API completos', priority: 'HIGH' as const },
  { id: 'i-test-coverage', title: 'Coverage mínimo de 60%', hint: 'Configurar threshold de cobertura', priority: 'MEDIUM' as const },
  { id: 'i-test-mock', title: 'Mocks e stubs configurados', hint: 'Mock de banco, APIs externas', priority: 'MEDIUM' as const },
];

const intermediateDevOpsItems = [
  { id: 'i-devops-docker', title: 'Dockerfile configurado', hint: 'Multi-stage build, imagem otimizada', priority: 'HIGH' as const },
  { id: 'i-devops-compose', title: 'Docker Compose para dev', hint: 'App + DB + Redis em containers', priority: 'HIGH' as const },
  { id: 'i-devops-ci', title: 'CI básico (lint + test)', hint: 'GitHub Actions, GitLab CI ou similar', priority: 'HIGH' as const },
  { id: 'i-devops-env-management', title: 'Gestão de ambientes', hint: 'Dev, staging, production separados', priority: 'MEDIUM' as const },
];

// ═══════════════════════════════════════════════════════════
// ADVANCED EXTRA ITEMS (adicionados ao intermediário)
// ═══════════════════════════════════════════════════════════

const advancedArchitectureItems = [
  { id: 'a-arch-clean', title: 'Clean Architecture', hint: 'Domain → Use Cases → Infrastructure', priority: 'HIGH' as const },
  { id: 'a-arch-solid', title: 'Princípios SOLID aplicados', hint: 'SRP, OCP, LSP, ISP, DIP', priority: 'HIGH' as const },
  { id: 'a-arch-cqrs', title: 'CQRS implementado', hint: 'Command/Query Responsibility Segregation', priority: 'MEDIUM' as const },
  { id: 'a-arch-events', title: 'Event-driven architecture', hint: 'Event bus, pub/sub entre módulos', priority: 'MEDIUM' as const },
  { id: 'a-arch-multi-tenant', title: 'Multi-tenancy preparado', hint: 'Schema-based ou row-level tenancy', priority: 'LOW' as const },
  { id: 'a-arch-folder-ddd', title: 'Estrutura DDD completa', hint: 'domain/entities, domain/value-objects, infra/repos', priority: 'HIGH' as const },
];

const advancedSecurityItems = [
  { id: 'a-sec-oauth', title: 'OAuth2 / SSO integrado', hint: 'Google, GitHub, Azure AD login', priority: 'HIGH' as const },
  { id: 'a-sec-2fa', title: 'Autenticação 2FA', hint: 'TOTP (Google Authenticator) ou SMS', priority: 'HIGH' as const },
  { id: 'a-sec-audit', title: 'Audit trail completo', hint: 'Log de todas as operações sensíveis', priority: 'HIGH' as const },
  { id: 'a-sec-waf', title: 'WAF configurado', hint: 'Web Application Firewall em produção', priority: 'MEDIUM' as const },
  { id: 'a-sec-penetration', title: 'Teste de penetração', hint: 'Pentest regular ou ferramentas como OWASP ZAP', priority: 'MEDIUM' as const },
  { id: 'a-sec-secret-mgmt', title: 'Gerenciamento de segredos', hint: 'Vault, AWS Secrets Manager ou similar', priority: 'HIGH' as const },
  { id: 'a-sec-data-masking', title: 'Mascaramento de dados', hint: 'PII sanitizado em logs e ambientes não-prod', priority: 'MEDIUM' as const },
];

const advancedDatabaseItems = [
  { id: 'a-db-audit-trail', title: 'Audit trail/log de alterações', hint: 'Tabela de histórico de todas as mutações', priority: 'HIGH' as const },
  { id: 'a-db-read-replica', title: 'Read replicas configuradas', hint: 'Separar leitura/escrita para performance', priority: 'MEDIUM' as const },
  { id: 'a-db-partitioning', title: 'Particionamento de tabelas', hint: 'Partitioning por data ou tenant', priority: 'LOW' as const },
  { id: 'a-db-monitoring', title: 'Monitoramento de queries', hint: 'Slow query log, pg_stat_statements', priority: 'HIGH' as const },
  { id: 'a-db-replication', title: 'Replicação e failover', hint: 'Replicação síncrona/async, auto-failover', priority: 'MEDIUM' as const },
];

const advancedFrontendItems = [
  { id: 'a-fe-i18n', title: 'Internacionalização (i18n)', hint: 'react-intl, i18next, múltiplos idiomas', priority: 'MEDIUM' as const },
  { id: 'a-fe-storybook', title: 'Storybook configurado', hint: 'Documentação visual de componentes', priority: 'MEDIUM' as const },
  { id: 'a-fe-pwa', title: 'PWA (Progressive Web App)', hint: 'Service worker, manifest, offline support', priority: 'LOW' as const },
  { id: 'a-fe-analytics', title: 'Analytics integrado', hint: 'GA4, Mixpanel ou Posthog', priority: 'MEDIUM' as const },
  { id: 'a-fe-ab-testing', title: 'A/B Testing', hint: 'Feature flags para testes de variação', priority: 'LOW' as const },
  { id: 'a-fe-micro-frontend', title: 'Micro-frontends (se aplicável)', hint: 'Module Federation ou Single-SPA', priority: 'LOW' as const },
];

const advancedPerformanceItems = [
  { id: 'a-perf-ssr', title: 'SSR / ISR / SSG configurado', hint: 'Next.js server rendering para SEO e perf', priority: 'HIGH' as const },
  { id: 'a-perf-edge', title: 'Edge computing / Workers', hint: 'Cloudflare Workers, Vercel Edge Functions', priority: 'MEDIUM' as const },
  { id: 'a-perf-queue', title: 'Filas para tarefas pesadas', hint: 'BullMQ, RabbitMQ ou SQS', priority: 'HIGH' as const },
  { id: 'a-perf-graphql', title: 'GraphQL com DataLoader', hint: 'Resolvers otimizados, batching', priority: 'MEDIUM' as const },
  { id: 'a-perf-web-vitals', title: 'Core Web Vitals otimizados', hint: 'LCP < 2.5s, FID < 100ms, CLS < 0.1', priority: 'HIGH' as const },
  { id: 'a-perf-load-test', title: 'Load testing configurado', hint: 'k6, Artillery ou JMeter', priority: 'MEDIUM' as const },
];

const advancedTestingItems = [
  { id: 'a-test-e2e', title: 'Testes E2E', hint: 'Cypress, Playwright para fluxos completos', priority: 'HIGH' as const },
  { id: 'a-test-mutation', title: 'Mutation testing', hint: 'Stryker.js para validar qualidade dos testes', priority: 'LOW' as const },
  { id: 'a-test-contract', title: 'Contract testing', hint: 'Pact.js para APIs entre serviços', priority: 'MEDIUM' as const },
  { id: 'a-test-coverage-80', title: 'Coverage mínimo de 80%', hint: 'Aumentar threshold de cobertura', priority: 'HIGH' as const },
  { id: 'a-test-visual', title: 'Visual regression testing', hint: 'Chromatic, Percy ou BackstopJS', priority: 'LOW' as const },
];

const advancedDevOpsItems = [
  { id: 'a-devops-cd', title: 'CD completo (auto-deploy)', hint: 'Deploy automático para staging/prod', priority: 'HIGH' as const },
  { id: 'a-devops-iac', title: 'Infrastructure as Code', hint: 'Terraform, Pulumi ou AWS CDK', priority: 'HIGH' as const },
  { id: 'a-devops-k8s', title: 'Kubernetes / Orquestração', hint: 'K8s, ECS ou similar para escala', priority: 'MEDIUM' as const },
  { id: 'a-devops-blue-green', title: 'Blue/Green ou Canary deploy', hint: 'Zero downtime deployments', priority: 'MEDIUM' as const },
  { id: 'a-devops-rollback', title: 'Rollback automático', hint: 'Reverter deploy em caso de falha', priority: 'HIGH' as const },
];

// ═══════════════════════════════════════════════════════════
// ADVANCED NEW WINGS
// ═══════════════════════════════════════════════════════════

const advancedMonitoringItems = [
  { id: 'a-mon-apm', title: 'APM configurado', hint: 'Datadog, New Relic ou Elastic APM', priority: 'HIGH' as const },
  { id: 'a-mon-logs', title: 'Centralização de logs', hint: 'ELK Stack, Grafana Loki ou CloudWatch', priority: 'HIGH' as const },
  { id: 'a-mon-alerts', title: 'Alertas configurados', hint: 'PagerDuty, Slack ou email para incidentes', priority: 'HIGH' as const },
  { id: 'a-mon-health', title: 'Health checks', hint: 'Endpoint /health para monitoramento', priority: 'HIGH' as const },
  { id: 'a-mon-metrics', title: 'Métricas de negócio', hint: 'Dashboards com KPIs da aplicação', priority: 'MEDIUM' as const },
  { id: 'a-mon-tracing', title: 'Distributed tracing', hint: 'OpenTelemetry, Jaeger para rastreamento', priority: 'MEDIUM' as const },
  { id: 'a-mon-uptime', title: 'Uptime monitoring', hint: 'BetterStack, UptimeRobot, StatusPage', priority: 'MEDIUM' as const },
];

const advancedDocumentationItems = [
  { id: 'a-doc-api', title: 'Documentação da API (Swagger)', hint: 'OpenAPI/Swagger para todos os endpoints', priority: 'HIGH' as const },
  { id: 'a-doc-architecture', title: 'ADRs (Architecture Decision Records)', hint: 'Documentar decisões arquiteturais', priority: 'MEDIUM' as const },
  { id: 'a-doc-runbook', title: 'Runbook de operações', hint: 'Guia de troubleshooting e operações', priority: 'MEDIUM' as const },
  { id: 'a-doc-onboarding', title: 'Guia de onboarding', hint: 'Documentação para novos devs', priority: 'MEDIUM' as const },
  { id: 'a-doc-changelog', title: 'Changelog automatizado', hint: 'Conventional commits + auto changelog', priority: 'LOW' as const },
];

// ═══════════════════════════════════════════════════════════
// DIRECTORY STRUCTURE WING (specific per level)
// ═══════════════════════════════════════════════════════════

const basicDirectoryItems = [
  { id: 'b-dir-src', title: 'Pasta src/ para código fonte', hint: 'Todo código da aplicação dentro de src/', priority: 'HIGH' as const },
  { id: 'b-dir-public', title: 'Pasta public/ para assets', hint: 'Imagens, fontes, favicon, robots.txt', priority: 'MEDIUM' as const },
  { id: 'b-dir-config', title: 'Pasta config/ ou .env', hint: 'Configurações centralizadas', priority: 'HIGH' as const },
  { id: 'b-dir-components', title: 'Pasta components/', hint: 'Componentes reutilizáveis do UI', priority: 'HIGH' as const },
  { id: 'b-dir-pages', title: 'Pasta pages/ ou routes/', hint: 'Telas/páginas da aplicação', priority: 'HIGH' as const },
];

const intermediateDirectoryItems = [
  { id: 'i-dir-services', title: 'Pasta services/', hint: 'Lógica de negócio e regras', priority: 'HIGH' as const },
  { id: 'i-dir-hooks', title: 'Pasta hooks/ (frontend)', hint: 'Custom hooks reutilizáveis', priority: 'MEDIUM' as const },
  { id: 'i-dir-utils', title: 'Pasta utils/ ou lib/', hint: 'Funções auxiliares e helpers', priority: 'MEDIUM' as const },
  { id: 'i-dir-middleware', title: 'Pasta middleware/', hint: 'Auth, validation, error handling', priority: 'HIGH' as const },
  { id: 'i-dir-types', title: 'Pasta types/ ou @types/', hint: 'Tipos TypeScript compartilhados', priority: 'MEDIUM' as const },
  { id: 'i-dir-tests', title: 'Pasta __tests__/ ou tests/', hint: 'Testes organizados por módulo', priority: 'HIGH' as const },
];

const advancedDirectoryItems = [
  { id: 'a-dir-domain', title: 'Pasta domain/', hint: 'Entidades, value objects, domain events', priority: 'HIGH' as const },
  { id: 'a-dir-usecases', title: 'Pasta usecases/ ou application/', hint: 'Casos de uso da aplicação', priority: 'HIGH' as const },
  { id: 'a-dir-infra', title: 'Pasta infrastructure/', hint: 'Implementações concretas (repos, adapters)', priority: 'HIGH' as const },
  { id: 'a-dir-shared', title: 'Pasta shared/ ou common/', hint: 'Código compartilhado entre módulos', priority: 'MEDIUM' as const },
  { id: 'a-dir-events', title: 'Pasta events/', hint: 'Event handlers e publishers', priority: 'MEDIUM' as const },
  { id: 'a-dir-docs', title: 'Pasta docs/', hint: 'ADRs, diagramas, runbooks', priority: 'MEDIUM' as const },
];

// ═══════════════════════════════════════════════════════════
// PROJECT-TYPE SPECIFIC ITEMS
// ═══════════════════════════════════════════════════════════

// REST API Backend
const restApiArchItems = [
  { id: 'rest-arch-layered', title: 'Arquitetura em camadas', hint: 'Controllers → Services → Repositories', priority: 'HIGH' as const },
  { id: 'rest-arch-error-handler', title: 'Error handler centralizado', hint: 'Middleware global para erros com status codes', priority: 'HIGH' as const },
  { id: 'rest-arch-validation', title: 'Middleware de validação', hint: 'Zod/Joi schemas para request body', priority: 'HIGH' as const },
  { id: 'rest-arch-versioning', title: 'Versionamento de API', hint: '/api/v1/, /api/v2/ ou header-based', priority: 'MEDIUM' as const },
  { id: 'rest-arch-serialization', title: 'Serialização/DTOs', hint: 'Transformar entidades para response', priority: 'MEDIUM' as const },
];

const restApiEndpointItems = [
  { id: 'rest-ep-crud', title: 'CRUD completo por recurso', hint: 'GET, POST, PUT, PATCH, DELETE', priority: 'HIGH' as const },
  { id: 'rest-ep-pagination', title: 'Paginação padronizada', hint: 'Cursor ou offset com meta (total, page)', priority: 'HIGH' as const },
  { id: 'rest-ep-filtering', title: 'Filtros e ordenação', hint: '?filter[status]=active&sort=-createdAt', priority: 'MEDIUM' as const },
  { id: 'rest-ep-status-codes', title: 'Status codes corretos', hint: '200, 201, 204, 400, 401, 403, 404, 500', priority: 'HIGH' as const },
  { id: 'rest-ep-error-format', title: 'Formato de erro padronizado', hint: '{ error: { code, message, details } }', priority: 'HIGH' as const },
  { id: 'rest-ep-hateoas', title: 'Links HATEOAS (opcional)', hint: 'Links para recursos relacionados', priority: 'LOW' as const },
];

const restApiSecurityItems = [
  { id: 'rest-sec-auth', title: 'Autenticação JWT', hint: 'Access + Refresh tokens', priority: 'CRITICAL' as const },
  { id: 'rest-sec-rbac', title: 'Autorização RBAC', hint: 'Guards por role nos endpoints', priority: 'HIGH' as const },
  { id: 'rest-sec-rate-limit', title: 'Rate limiting', hint: 'Por IP/user, diferentes limites por rota', priority: 'HIGH' as const },
  { id: 'rest-sec-cors', title: 'CORS configurado', hint: 'Origens, methods, headers permitidos', priority: 'HIGH' as const },
  { id: 'rest-sec-helmet', title: 'Headers de segurança', hint: 'Helmet.js ou equivalente', priority: 'HIGH' as const },
  { id: 'rest-sec-input-sanitize', title: 'Sanitização de input', hint: 'Prevenir XSS, SQL Injection', priority: 'CRITICAL' as const },
];

const restApiDocsItems = [
  { id: 'rest-doc-swagger', title: 'Swagger/OpenAPI', hint: 'Documentação interativa da API', priority: 'HIGH' as const },
  { id: 'rest-doc-postman', title: 'Collection Postman/Insomnia', hint: 'Collection exportável para testes', priority: 'MEDIUM' as const },
  { id: 'rest-doc-examples', title: 'Exemplos de request/response', hint: 'Documentar payloads e respostas', priority: 'MEDIUM' as const },
  { id: 'rest-doc-errors', title: 'Catálogo de erros', hint: 'Todos os códigos de erro documentados', priority: 'MEDIUM' as const },
];

const restApiTestItems = [
  { id: 'rest-test-unit', title: 'Testes unitários de services', hint: 'Jest/Vitest para lógica de negócio', priority: 'HIGH' as const },
  { id: 'rest-test-integration', title: 'Testes de integração', hint: 'Supertest para endpoints completos', priority: 'HIGH' as const },
  { id: 'rest-test-db', title: 'Testes com banco isolado', hint: 'Banco de teste separado ou in-memory', priority: 'HIGH' as const },
  { id: 'rest-test-coverage', title: 'Coverage mínimo 70%', hint: 'Configurar threshold no CI', priority: 'MEDIUM' as const },
];

// SaaS Fullstack
const saasAuthItems = [
  { id: 'saas-auth-register', title: 'Registro com email verificação', hint: 'Fluxo de signup + email de confirmação', priority: 'CRITICAL' as const },
  { id: 'saas-auth-login', title: 'Login com JWT/Session', hint: 'Access token + refresh token', priority: 'CRITICAL' as const },
  { id: 'saas-auth-oauth', title: 'Login social (Google/GitHub)', hint: 'OAuth2 com passport.js ou NextAuth', priority: 'HIGH' as const },
  { id: 'saas-auth-forgot', title: 'Recuperação de senha', hint: 'Email com link de reset (token expirável)', priority: 'HIGH' as const },
  { id: 'saas-auth-2fa', title: '2FA (Two-Factor Auth)', hint: 'TOTP com Google Authenticator', priority: 'MEDIUM' as const },
  { id: 'saas-auth-rbac', title: 'Roles e permissões', hint: 'Owner, Admin, Member, Viewer', priority: 'HIGH' as const },
];

const saasMultiTenantItems = [
  { id: 'saas-tenant-org', title: 'Organizações/Workspaces', hint: 'Cada cliente tem seu workspace isolado', priority: 'CRITICAL' as const },
  { id: 'saas-tenant-invite', title: 'Convite de membros', hint: 'Email de convite para organização', priority: 'HIGH' as const },
  { id: 'saas-tenant-isolation', title: 'Isolamento de dados', hint: 'Row-level ou schema-level tenancy', priority: 'CRITICAL' as const },
  { id: 'saas-tenant-switch', title: 'Troca de workspace', hint: 'Alternar entre organizações', priority: 'HIGH' as const },
  { id: 'saas-tenant-settings', title: 'Configurações por tenant', hint: 'Branding, preferências, limites', priority: 'MEDIUM' as const },
];

const saasBillingItems = [
  { id: 'saas-bill-plans', title: 'Página de planos/pricing', hint: 'Free, Pro, Enterprise com features', priority: 'CRITICAL' as const },
  { id: 'saas-bill-stripe', title: 'Integração Stripe/pagamento', hint: 'Checkout, webhooks, portal do cliente', priority: 'CRITICAL' as const },
  { id: 'saas-bill-trial', title: 'Trial period', hint: 'Período de teste gratuito configurável', priority: 'HIGH' as const },
  { id: 'saas-bill-subscription', title: 'Gestão de assinaturas', hint: 'Upgrade, downgrade, cancelamento', priority: 'HIGH' as const },
  { id: 'saas-bill-invoices', title: 'Invoices/faturas', hint: 'Histórico de pagamentos e notas fiscais', priority: 'MEDIUM' as const },
  { id: 'saas-bill-usage', title: 'Limites por plano', hint: 'Feature gating baseado no plano', priority: 'HIGH' as const },
];

const saasDashboardItems = [
  { id: 'saas-dash-overview', title: 'Dashboard overview', hint: 'Métricas principais numa visão geral', priority: 'HIGH' as const },
  { id: 'saas-dash-charts', title: 'Gráficos e analytics', hint: 'Charts de uso, crescimento, KPIs', priority: 'MEDIUM' as const },
  { id: 'saas-dash-notifications', title: 'Central de notificações', hint: 'In-app + email notifications', priority: 'HIGH' as const },
  { id: 'saas-dash-settings', title: 'Página de settings', hint: 'Perfil, segurança, integrações', priority: 'HIGH' as const },
  { id: 'saas-dash-onboarding', title: 'Onboarding flow', hint: 'Tutorial/wizard para novos usuários', priority: 'MEDIUM' as const },
];

// E-commerce
const ecomCatalogItems = [
  { id: 'ecom-cat-products', title: 'Catálogo de produtos', hint: 'Listagem com busca, filtros e categorias', priority: 'CRITICAL' as const },
  { id: 'ecom-cat-detail', title: 'Página de detalhe do produto', hint: 'Imagens, descrição, variações, preço', priority: 'CRITICAL' as const },
  { id: 'ecom-cat-categories', title: 'Sistema de categorias', hint: 'Categorias multinível com breadcrumb', priority: 'HIGH' as const },
  { id: 'ecom-cat-search', title: 'Busca avançada', hint: 'Full-text search com Algolia ou ElasticSearch', priority: 'HIGH' as const },
  { id: 'ecom-cat-reviews', title: 'Avaliações e reviews', hint: 'Rating stars + comentários de clientes', priority: 'MEDIUM' as const },
  { id: 'ecom-cat-wishlist', title: 'Lista de desejos', hint: 'Favoritar produtos para comprar depois', priority: 'LOW' as const },
];

const ecomCartItems = [
  { id: 'ecom-cart-add', title: 'Carrinho de compras', hint: 'Adicionar, remover, atualizar quantidade', priority: 'CRITICAL' as const },
  { id: 'ecom-cart-persist', title: 'Carrinho persistente', hint: 'Salvar carrinho no localStorage ou server', priority: 'HIGH' as const },
  { id: 'ecom-cart-coupon', title: 'Sistema de cupons', hint: 'Aplicar descontos percentuais/fixos', priority: 'HIGH' as const },
  { id: 'ecom-cart-shipping', title: 'Cálculo de frete', hint: 'API dos Correios ou transportadoras', priority: 'CRITICAL' as const },
  { id: 'ecom-cart-summary', title: 'Resumo do pedido', hint: 'Subtotal, frete, descontos, total', priority: 'HIGH' as const },
];

const ecomCheckoutItems = [
  { id: 'ecom-ck-address', title: 'Formulário de endereço', hint: 'CEP com auto-fill, validação completa', priority: 'CRITICAL' as const },
  { id: 'ecom-ck-payment', title: 'Gateway de pagamento', hint: 'Stripe, MercadoPago, PagSeguro, PIX', priority: 'CRITICAL' as const },
  { id: 'ecom-ck-confirmation', title: 'Página de confirmação', hint: 'Resumo + número do pedido', priority: 'HIGH' as const },
  { id: 'ecom-ck-email', title: 'Email de confirmação', hint: 'Notificação pós-compra automática', priority: 'HIGH' as const },
  { id: 'ecom-ck-tracking', title: 'Rastreamento de pedido', hint: 'Status do pedido em tempo real', priority: 'HIGH' as const },
];

const ecomAdminItems = [
  { id: 'ecom-admin-dashboard', title: 'Dashboard admin', hint: 'Vendas, pedidos, produtos mais vendidos', priority: 'HIGH' as const },
  { id: 'ecom-admin-products', title: 'CRUD de produtos', hint: 'Cadastro com imagens, variações, estoque', priority: 'CRITICAL' as const },
  { id: 'ecom-admin-orders', title: 'Gestão de pedidos', hint: 'Status, filtros, ações em lote', priority: 'HIGH' as const },
  { id: 'ecom-admin-inventory', title: 'Controle de estoque', hint: 'Alertas de estoque baixo, movimentação', priority: 'HIGH' as const },
  { id: 'ecom-admin-reports', title: 'Relatórios de vendas', hint: 'Gráficos por período, produto, região', priority: 'MEDIUM' as const },
];

// Mobile App (React Native)
const mobileArchItems = [
  { id: 'mob-arch-navigation', title: 'Navegação configurada', hint: 'React Navigation com Stack, Tab, Drawer', priority: 'CRITICAL' as const },
  { id: 'mob-arch-state', title: 'Estado global', hint: 'Zustand, Redux Toolkit ou Context API', priority: 'HIGH' as const },
  { id: 'mob-arch-api-layer', title: 'Camada de API', hint: 'Axios/fetch com interceptors e retry', priority: 'HIGH' as const },
  { id: 'mob-arch-offline', title: 'Modo offline', hint: 'AsyncStorage, MMKV ou WatermelonDB', priority: 'MEDIUM' as const },
  { id: 'mob-arch-deep-linking', title: 'Deep linking configurado', hint: 'Links universais iOS + App Links Android', priority: 'MEDIUM' as const },
  { id: 'mob-arch-env', title: 'Variáveis por ambiente', hint: 'react-native-config para dev/staging/prod', priority: 'HIGH' as const },
];

const mobileUIItems = [
  { id: 'mob-ui-design-system', title: 'Design system mobile', hint: 'Tokens, cores, tipografia nativa', priority: 'HIGH' as const },
  { id: 'mob-ui-component-lib', title: 'Biblioteca de componentes', hint: 'NativeBase, Gluestack ou customizado', priority: 'HIGH' as const },
  { id: 'mob-ui-responsive', title: 'Responsividade mobile', hint: 'Dimensões relativas, SafeAreaView', priority: 'HIGH' as const },
  { id: 'mob-ui-animations', title: 'Animações', hint: 'Reanimated, Moti ou Animated API', priority: 'MEDIUM' as const },
  { id: 'mob-ui-gestures', title: 'Gestos', hint: 'Gesture Handler para swipe, pinch, etc.', priority: 'MEDIUM' as const },
  { id: 'mob-ui-dark-mode', title: 'Dark/Light mode', hint: 'Tema adaptativo ao sistema', priority: 'MEDIUM' as const },
];

const mobileNativeItems = [
  { id: 'mob-native-push', title: 'Push notifications', hint: 'Firebase Cloud Messaging (FCM/APNs)', priority: 'HIGH' as const },
  { id: 'mob-native-camera', title: 'Câmera/Galeria', hint: 'react-native-image-picker ou expo-camera', priority: 'MEDIUM' as const },
  { id: 'mob-native-location', title: 'Geolocalização', hint: 'GPS com permissões e fallback', priority: 'MEDIUM' as const },
  { id: 'mob-native-biometrics', title: 'Biometria', hint: 'FaceID/TouchID para autenticação', priority: 'MEDIUM' as const },
  { id: 'mob-native-permissions', title: 'Gestão de permissões', hint: 'Solicitar e verificar permissões', priority: 'HIGH' as const },
];

const mobileDeployItems = [
  { id: 'mob-deploy-signing', title: 'App signing configurado', hint: 'Keystore Android + Certificates iOS', priority: 'CRITICAL' as const },
  { id: 'mob-deploy-fastlane', title: 'Fastlane/EAS Build', hint: 'Automação de build e deploy', priority: 'HIGH' as const },
  { id: 'mob-deploy-codepush', title: 'OTA updates', hint: 'CodePush ou EAS Update para updates rápidos', priority: 'MEDIUM' as const },
  { id: 'mob-deploy-beta', title: 'Distribuição beta', hint: 'TestFlight (iOS) + Google Play Beta', priority: 'HIGH' as const },
  { id: 'mob-deploy-store', title: 'Store listing', hint: 'Screenshots, descrição, keywords otimizados', priority: 'HIGH' as const },
];

// Landing Page / Marketing
const landingContentItems = [
  { id: 'land-content-hero', title: 'Seção Hero impactante', hint: 'Headline clara + CTA principal + visual', priority: 'CRITICAL' as const },
  { id: 'land-content-features', title: 'Seção de features', hint: 'Cards ou grid com benefícios do produto', priority: 'HIGH' as const },
  { id: 'land-content-social', title: 'Prova social', hint: 'Depoimentos, logos de clientes, números', priority: 'HIGH' as const },
  { id: 'land-content-pricing', title: 'Tabela de preços', hint: 'Planos comparativos com CTA', priority: 'HIGH' as const },
  { id: 'land-content-faq', title: 'Seção de FAQ', hint: 'Accordion com perguntas frequentes', priority: 'MEDIUM' as const },
  { id: 'land-content-cta', title: 'CTAs estratégicos', hint: 'Botões de ação em pontos-chave', priority: 'HIGH' as const },
  { id: 'land-content-footer', title: 'Footer completo', hint: 'Links, redes sociais, legal, newsletter', priority: 'MEDIUM' as const },
];

const landingSEOItems = [
  { id: 'land-seo-meta', title: 'Meta tags otimizadas', hint: 'Title, description, og:image por página', priority: 'CRITICAL' as const },
  { id: 'land-seo-structured', title: 'Dados estruturados', hint: 'JSON-LD schema para rich snippets', priority: 'HIGH' as const },
  { id: 'land-seo-sitemap', title: 'Sitemap.xml', hint: 'Sitemap automático para indexação', priority: 'HIGH' as const },
  { id: 'land-seo-robots', title: 'Robots.txt configurado', hint: 'Controlar crawling e indexação', priority: 'HIGH' as const },
  { id: 'land-seo-canonical', title: 'URLs canônicas', hint: 'Evitar conteúdo duplicado', priority: 'MEDIUM' as const },
  { id: 'land-seo-alt', title: 'Alt text em imagens', hint: 'Descrições acessíveis e SEO-friendly', priority: 'MEDIUM' as const },
];

const landingPerfItems = [
  { id: 'land-perf-vitals', title: 'Core Web Vitals', hint: 'LCP < 2.5s, FID < 100ms, CLS < 0.1', priority: 'CRITICAL' as const },
  { id: 'land-perf-images', title: 'Imagens otimizadas', hint: 'WebP/AVIF, lazy loading, srcset', priority: 'HIGH' as const },
  { id: 'land-perf-fonts', title: 'Fontes otimizadas', hint: 'font-display: swap, subset, preload', priority: 'HIGH' as const },
  { id: 'land-perf-minify', title: 'CSS/JS minificados', hint: 'Build otimizado com tree shaking', priority: 'HIGH' as const },
  { id: 'land-perf-cdn', title: 'CDN global', hint: 'Assets servidos via Cloudflare/Vercel', priority: 'HIGH' as const },
];

const landingAnalyticsItems = [
  { id: 'land-analytics-ga', title: 'Google Analytics / GA4', hint: 'Tracking de pageviews e eventos', priority: 'HIGH' as const },
  { id: 'land-analytics-conversion', title: 'Tracking de conversão', hint: 'Eventos de signup, click em CTA, etc.', priority: 'HIGH' as const },
  { id: 'land-analytics-heatmap', title: 'Heatmaps', hint: 'Hotjar, Clarity para comportamento', priority: 'MEDIUM' as const },
  { id: 'land-analytics-ab', title: 'A/B testing', hint: 'Testar variações de headlines, CTAs', priority: 'MEDIUM' as const },
  { id: 'land-analytics-gdpr', title: 'LGPD/GDPR compliance', hint: 'Cookie banner, consentimento, privacy', priority: 'HIGH' as const },
];

// Microservices
const microArchItems = [
  { id: 'micro-arch-bounded', title: 'Bounded contexts definidos', hint: 'Cada serviço = contexto delimitado', priority: 'CRITICAL' as const },
  { id: 'micro-arch-api-gateway', title: 'API Gateway', hint: 'Kong, AWS API Gateway ou custom', priority: 'HIGH' as const },
  { id: 'micro-arch-service-mesh', title: 'Service mesh (opcional)', hint: 'Istio, Linkerd para comunicação', priority: 'LOW' as const },
  { id: 'micro-arch-events', title: 'Event-driven communication', hint: 'Kafka, RabbitMQ, SQS entre serviços', priority: 'CRITICAL' as const },
  { id: 'micro-arch-saga', title: 'Saga pattern', hint: 'Transações distribuídas com compensação', priority: 'HIGH' as const },
  { id: 'micro-arch-registry', title: 'Service registry', hint: 'Consul, Eureka ou DNS-based discovery', priority: 'MEDIUM' as const },
];

const microInfraItems = [
  { id: 'micro-infra-k8s', title: 'Kubernetes configurado', hint: 'Deployments, services, ingress', priority: 'HIGH' as const },
  { id: 'micro-infra-helm', title: 'Helm charts', hint: 'Packaging e deploy padronizado', priority: 'HIGH' as const },
  { id: 'micro-infra-ci-cd', title: 'CI/CD por serviço', hint: 'Pipeline independente por microservice', priority: 'CRITICAL' as const },
  { id: 'micro-infra-docker', title: 'Docker multi-service', hint: 'Compose para dev, K8s para prod', priority: 'HIGH' as const },
  { id: 'micro-infra-iac', title: 'Infrastructure as Code', hint: 'Terraform/Pulumi para toda infra', priority: 'HIGH' as const },
];

const microObservabilityItems = [
  { id: 'micro-obs-tracing', title: 'Distributed tracing', hint: 'OpenTelemetry, Jaeger, Zipkin', priority: 'CRITICAL' as const },
  { id: 'micro-obs-logs', title: 'Logs centralizados', hint: 'ELK Stack ou Grafana Loki', priority: 'CRITICAL' as const },
  { id: 'micro-obs-metrics', title: 'Métricas por serviço', hint: 'Prometheus + Grafana dashboards', priority: 'HIGH' as const },
  { id: 'micro-obs-alerts', title: 'Alertas inteligentes', hint: 'Alertas por latência, error rate, etc.', priority: 'HIGH' as const },
  { id: 'micro-obs-health', title: 'Health endpoints', hint: '/health e /ready em cada serviço', priority: 'HIGH' as const },
  { id: 'micro-obs-circuit', title: 'Circuit breaker', hint: 'Resilience4j, Polly para fallback', priority: 'HIGH' as const },
];

const microDataItems = [
  { id: 'micro-data-per-service', title: 'Database per service', hint: 'Cada serviço com seu próprio banco', priority: 'CRITICAL' as const },
  { id: 'micro-data-eventual', title: 'Consistência eventual', hint: 'Event sourcing ou outbox pattern', priority: 'HIGH' as const },
  { id: 'micro-data-cdc', title: 'Change Data Capture', hint: 'Debezium para sincronizar dados', priority: 'MEDIUM' as const },
  { id: 'micro-data-cache', title: 'Cache distribuído', hint: 'Redis Cluster para cache compartilhado', priority: 'HIGH' as const },
  { id: 'micro-data-idempotency', title: 'Idempotência', hint: 'Chaves de idempotência para retry seguro', priority: 'HIGH' as const },
];

const microSecurityItems = [
  { id: 'micro-sec-mtls', title: 'mTLS entre serviços', hint: 'Comunicação criptografada service-to-service', priority: 'HIGH' as const },
  { id: 'micro-sec-auth-central', title: 'Auth centralizado', hint: 'Keycloak, Auth0, ou serviço de auth', priority: 'CRITICAL' as const },
  { id: 'micro-sec-api-keys', title: 'API keys internas', hint: 'Tokens para comunicação entre serviços', priority: 'HIGH' as const },
  { id: 'micro-sec-network', title: 'Network policies', hint: 'Isolar tráfego entre namespaces', priority: 'HIGH' as const },
  { id: 'micro-sec-secrets', title: 'Gestão de segredos', hint: 'Vault ou K8s Secrets criptografados', priority: 'HIGH' as const },
];

// ═══════════════════════════════════════════════════════════
// BUILD PRESET FUNCTIONS
// ═══════════════════════════════════════════════════════════

function buildBasicWings(): WingTemplate[] {
  return [
    {
      id: 'directory-structure',
      moduleId: 'directory-structure',
      label: 'Estrutura de Diretórios',
      icon: 'FolderTree',
      color: '#a78bfa',
      defaultItems: basicDirectoryItems,
    },
    {
      id: 'architecture',
      moduleId: 'architecture',
      label: 'Arquitetura',
      icon: 'Layout',
      color: '#8b5cf6',
      defaultItems: basicArchitectureItems,
    },
    {
      id: 'security',
      moduleId: 'security',
      label: 'Segurança',
      icon: 'Lock',
      color: '#ef4444',
      defaultItems: basicSecurityItems,
    },
    {
      id: 'database',
      moduleId: 'database',
      label: 'Banco de Dados',
      icon: 'Database',
      color: '#22c55e',
      defaultItems: basicDatabaseItems,
    },
    {
      id: 'frontend',
      moduleId: 'frontend',
      label: 'Frontend',
      icon: 'Palette',
      color: '#06b6d4',
      defaultItems: basicFrontendItems,
    },
    {
      id: 'performance',
      moduleId: 'performance',
      label: 'Performance',
      icon: 'Zap',
      color: '#f59e0b',
      defaultItems: basicPerformanceItems,
    },
  ];
}

function buildIntermediateWings(): WingTemplate[] {
  return [
    {
      id: 'directory-structure',
      moduleId: 'directory-structure',
      label: 'Estrutura de Diretórios',
      icon: 'FolderTree',
      color: '#a78bfa',
      defaultItems: [...basicDirectoryItems, ...intermediateDirectoryItems],
    },
    {
      id: 'architecture',
      moduleId: 'architecture',
      label: 'Arquitetura',
      icon: 'Layout',
      color: '#8b5cf6',
      defaultItems: [...basicArchitectureItems, ...intermediateArchitectureItems],
    },
    {
      id: 'security',
      moduleId: 'security',
      label: 'Segurança',
      icon: 'Lock',
      color: '#ef4444',
      defaultItems: [...basicSecurityItems, ...intermediateSecurityItems],
    },
    {
      id: 'database',
      moduleId: 'database',
      label: 'Banco de Dados',
      icon: 'Database',
      color: '#22c55e',
      defaultItems: [...basicDatabaseItems, ...intermediateDatabaseItems],
    },
    {
      id: 'frontend',
      moduleId: 'frontend',
      label: 'Frontend',
      icon: 'Palette',
      color: '#06b6d4',
      defaultItems: [...basicFrontendItems, ...intermediateFrontendItems],
    },
    {
      id: 'performance',
      moduleId: 'performance',
      label: 'Performance',
      icon: 'Zap',
      color: '#f59e0b',
      defaultItems: [...basicPerformanceItems, ...intermediatePerformanceItems],
    },
    {
      id: 'testing',
      moduleId: 'testing',
      label: 'Testes',
      icon: 'FlaskConical',
      color: '#ec4899',
      defaultItems: intermediateTestingItems,
    },
    {
      id: 'devops',
      moduleId: 'devops',
      label: 'DevOps & CI/CD',
      icon: 'Container',
      color: '#f97316',
      defaultItems: intermediateDevOpsItems,
    },
  ];
}

function buildAdvancedWings(): WingTemplate[] {
  return [
    {
      id: 'directory-structure',
      moduleId: 'directory-structure',
      label: 'Estrutura de Diretórios',
      icon: 'FolderTree',
      color: '#a78bfa',
      defaultItems: [...basicDirectoryItems, ...intermediateDirectoryItems, ...advancedDirectoryItems],
    },
    {
      id: 'architecture',
      moduleId: 'architecture',
      label: 'Arquitetura',
      icon: 'Layout',
      color: '#8b5cf6',
      defaultItems: [...basicArchitectureItems, ...intermediateArchitectureItems, ...advancedArchitectureItems],
    },
    {
      id: 'security',
      moduleId: 'security',
      label: 'Segurança',
      icon: 'Lock',
      color: '#ef4444',
      defaultItems: [...basicSecurityItems, ...intermediateSecurityItems, ...advancedSecurityItems],
    },
    {
      id: 'database',
      moduleId: 'database',
      label: 'Banco de Dados',
      icon: 'Database',
      color: '#22c55e',
      defaultItems: [...basicDatabaseItems, ...intermediateDatabaseItems, ...advancedDatabaseItems],
    },
    {
      id: 'frontend',
      moduleId: 'frontend',
      label: 'Frontend',
      icon: 'Palette',
      color: '#06b6d4',
      defaultItems: [...basicFrontendItems, ...intermediateFrontendItems, ...advancedFrontendItems],
    },
    {
      id: 'performance',
      moduleId: 'performance',
      label: 'Performance',
      icon: 'Zap',
      color: '#f59e0b',
      defaultItems: [...basicPerformanceItems, ...intermediatePerformanceItems, ...advancedPerformanceItems],
    },
    {
      id: 'testing',
      moduleId: 'testing',
      label: 'Testes',
      icon: 'FlaskConical',
      color: '#ec4899',
      defaultItems: [...intermediateTestingItems, ...advancedTestingItems],
    },
    {
      id: 'devops',
      moduleId: 'devops',
      label: 'DevOps & CI/CD',
      icon: 'Container',
      color: '#f97316',
      defaultItems: [...intermediateDevOpsItems, ...advancedDevOpsItems],
    },
    {
      id: 'monitoring',
      moduleId: 'monitoring',
      label: 'Monitoramento & Observabilidade',
      icon: 'Activity',
      color: '#14b8a6',
      defaultItems: advancedMonitoringItems,
    },
    {
      id: 'documentation',
      moduleId: 'documentation',
      label: 'Documentação',
      icon: 'BookOpen',
      color: '#64748b',
      defaultItems: advancedDocumentationItems,
    },
  ];
}

function buildRestApiWings(): WingTemplate[] {
  return [
    {
      id: 'architecture',
      moduleId: 'architecture',
      label: 'Arquitetura & Estrutura',
      icon: 'Layout',
      color: '#8b5cf6',
      defaultItems: restApiArchItems,
    },
    {
      id: 'endpoints',
      moduleId: 'endpoints',
      label: 'Endpoints & Rotas',
      icon: 'Route',
      color: '#06b6d4',
      defaultItems: restApiEndpointItems,
    },
    {
      id: 'security',
      moduleId: 'security',
      label: 'Segurança',
      icon: 'Lock',
      color: '#ef4444',
      defaultItems: restApiSecurityItems,
    },
    {
      id: 'database',
      moduleId: 'database',
      label: 'Banco de Dados',
      icon: 'Database',
      color: '#22c55e',
      defaultItems: [...basicDatabaseItems, ...intermediateDatabaseItems],
    },
    {
      id: 'documentation',
      moduleId: 'documentation',
      label: 'Documentação',
      icon: 'BookOpen',
      color: '#64748b',
      defaultItems: restApiDocsItems,
    },
    {
      id: 'testing',
      moduleId: 'testing',
      label: 'Testes',
      icon: 'FlaskConical',
      color: '#ec4899',
      defaultItems: restApiTestItems,
    },
    {
      id: 'devops',
      moduleId: 'devops',
      label: 'DevOps & CI/CD',
      icon: 'Container',
      color: '#f97316',
      defaultItems: intermediateDevOpsItems,
    },
  ];
}

function buildSaasWings(): WingTemplate[] {
  return [
    {
      id: 'auth',
      moduleId: 'auth',
      label: 'Autenticação & Autorização',
      icon: 'KeyRound',
      color: '#ef4444',
      defaultItems: saasAuthItems,
    },
    {
      id: 'multi-tenant',
      moduleId: 'multi-tenant',
      label: 'Multi-tenancy',
      icon: 'Building2',
      color: '#8b5cf6',
      defaultItems: saasMultiTenantItems,
    },
    {
      id: 'billing',
      moduleId: 'billing',
      label: 'Billing & Assinaturas',
      icon: 'CreditCard',
      color: '#22c55e',
      defaultItems: saasBillingItems,
    },
    {
      id: 'dashboard',
      moduleId: 'dashboard',
      label: 'Dashboard & UX',
      icon: 'LayoutDashboard',
      color: '#06b6d4',
      defaultItems: saasDashboardItems,
    },
    {
      id: 'database',
      moduleId: 'database',
      label: 'Banco de Dados',
      icon: 'Database',
      color: '#14b8a6',
      defaultItems: [...basicDatabaseItems, ...intermediateDatabaseItems],
    },
    {
      id: 'performance',
      moduleId: 'performance',
      label: 'Performance',
      icon: 'Zap',
      color: '#f59e0b',
      defaultItems: [...basicPerformanceItems, ...intermediatePerformanceItems],
    },
    {
      id: 'testing',
      moduleId: 'testing',
      label: 'Testes',
      icon: 'FlaskConical',
      color: '#ec4899',
      defaultItems: [...intermediateTestingItems, ...advancedTestingItems],
    },
    {
      id: 'devops',
      moduleId: 'devops',
      label: 'DevOps & CI/CD',
      icon: 'Container',
      color: '#f97316',
      defaultItems: [...intermediateDevOpsItems, ...advancedDevOpsItems],
    },
  ];
}

function buildEcommerceWings(): WingTemplate[] {
  return [
    {
      id: 'catalog',
      moduleId: 'catalog',
      label: 'Catálogo & Produtos',
      icon: 'ShoppingBag',
      color: '#8b5cf6',
      defaultItems: ecomCatalogItems,
    },
    {
      id: 'cart',
      moduleId: 'cart',
      label: 'Carrinho & Cupons',
      icon: 'ShoppingCart',
      color: '#06b6d4',
      defaultItems: ecomCartItems,
    },
    {
      id: 'checkout',
      moduleId: 'checkout',
      label: 'Checkout & Pagamento',
      icon: 'CreditCard',
      color: '#22c55e',
      defaultItems: ecomCheckoutItems,
    },
    {
      id: 'admin',
      moduleId: 'admin',
      label: 'Painel Admin',
      icon: 'LayoutDashboard',
      color: '#f59e0b',
      defaultItems: ecomAdminItems,
    },
    {
      id: 'security',
      moduleId: 'security',
      label: 'Segurança',
      icon: 'Lock',
      color: '#ef4444',
      defaultItems: [...basicSecurityItems, ...intermediateSecurityItems],
    },
    {
      id: 'performance',
      moduleId: 'performance',
      label: 'Performance & SEO',
      icon: 'Zap',
      color: '#f97316',
      defaultItems: [...basicPerformanceItems, ...landingSEOItems],
    },
  ];
}

function buildMobileAppWings(): WingTemplate[] {
  return [
    {
      id: 'architecture',
      moduleId: 'architecture',
      label: 'Arquitetura & Navegação',
      icon: 'Layout',
      color: '#8b5cf6',
      defaultItems: mobileArchItems,
    },
    {
      id: 'ui',
      moduleId: 'ui',
      label: 'UI & Design System',
      icon: 'Palette',
      color: '#06b6d4',
      defaultItems: mobileUIItems,
    },
    {
      id: 'native-features',
      moduleId: 'native-features',
      label: 'Features Nativas',
      icon: 'Smartphone',
      color: '#22c55e',
      defaultItems: mobileNativeItems,
    },
    {
      id: 'security',
      moduleId: 'security',
      label: 'Segurança',
      icon: 'Lock',
      color: '#ef4444',
      defaultItems: [
        { id: 'mob-sec-keychain', title: 'Keychain/Keystore', hint: 'Armazenar tokens de forma segura', priority: 'CRITICAL' as const },
        { id: 'mob-sec-ssl-pinning', title: 'SSL Pinning', hint: 'Certificado fixo para prevenir MITM', priority: 'HIGH' as const },
        { id: 'mob-sec-obfuscation', title: 'Ofuscação de código', hint: 'ProGuard (Android), não expor keys', priority: 'HIGH' as const },
        { id: 'mob-sec-jailbreak', title: 'Detecção de jailbreak/root', hint: 'Verificar integridade do dispositivo', priority: 'MEDIUM' as const },
      ],
    },
    {
      id: 'deploy',
      moduleId: 'deploy',
      label: 'Build & Deploy',
      icon: 'Rocket',
      color: '#f97316',
      defaultItems: mobileDeployItems,
    },
    {
      id: 'testing',
      moduleId: 'testing',
      label: 'Testes',
      icon: 'FlaskConical',
      color: '#ec4899',
      defaultItems: [
        { id: 'mob-test-unit', title: 'Testes unitários', hint: 'Jest para lógica e hooks', priority: 'HIGH' as const },
        { id: 'mob-test-component', title: 'Testes de componentes', hint: 'React Native Testing Library', priority: 'HIGH' as const },
        { id: 'mob-test-e2e', title: 'Testes E2E', hint: 'Detox ou Maestro para fluxos completos', priority: 'HIGH' as const },
        { id: 'mob-test-devices', title: 'Testes em dispositivos reais', hint: 'BrowserStack, Firebase Test Lab', priority: 'MEDIUM' as const },
      ],
    },
  ];
}

function buildLandingPageWings(): WingTemplate[] {
  return [
    {
      id: 'content',
      moduleId: 'content',
      label: 'Conteúdo & Seções',
      icon: 'FileText',
      color: '#8b5cf6',
      defaultItems: landingContentItems,
    },
    {
      id: 'seo',
      moduleId: 'seo',
      label: 'SEO & Metadados',
      icon: 'Search',
      color: '#22c55e',
      defaultItems: landingSEOItems,
    },
    {
      id: 'performance',
      moduleId: 'performance',
      label: 'Performance & Velocidade',
      icon: 'Zap',
      color: '#f59e0b',
      defaultItems: landingPerfItems,
    },
    {
      id: 'analytics',
      moduleId: 'analytics',
      label: 'Analytics & Conversão',
      icon: 'BarChart3',
      color: '#06b6d4',
      defaultItems: landingAnalyticsItems,
    },
    {
      id: 'design',
      moduleId: 'design',
      label: 'Design & Responsividade',
      icon: 'Palette',
      color: '#ec4899',
      defaultItems: [
        { id: 'land-design-responsive', title: 'Design 100% responsivo', hint: 'Mobile, tablet, desktop perfeito', priority: 'CRITICAL' as const },
        { id: 'land-design-animations', title: 'Animações de scroll', hint: 'AOS, Framer Motion, GSAP para reveal', priority: 'MEDIUM' as const },
        { id: 'land-design-typography', title: 'Hierarquia tipográfica', hint: 'Títulos, subtítulos, body text claros', priority: 'HIGH' as const },
        { id: 'land-design-consistency', title: 'Consistência visual', hint: 'Paleta de cores e espaçamento uniforme', priority: 'HIGH' as const },
        { id: 'land-design-contrast', title: 'Contraste & acessibilidade', hint: 'WCAG AA mínimo, texto legível', priority: 'HIGH' as const },
      ],
    },
    {
      id: 'deploy',
      moduleId: 'deploy',
      label: 'Deploy & Infra',
      icon: 'Globe',
      color: '#f97316',
      defaultItems: [
        { id: 'land-deploy-hosting', title: 'Hosting configurado', hint: 'Vercel, Netlify ou CloudFront', priority: 'HIGH' as const },
        { id: 'land-deploy-domain', title: 'Domínio customizado', hint: 'DNS configurado + SSL automático', priority: 'HIGH' as const },
        { id: 'land-deploy-ci', title: 'Deploy automático', hint: 'Push to main = deploy em produção', priority: 'MEDIUM' as const },
        { id: 'land-deploy-preview', title: 'Preview deployments', hint: 'Preview por branch/PR', priority: 'LOW' as const },
      ],
    },
  ];
}

function buildMicroservicesWings(): WingTemplate[] {
  return [
    {
      id: 'architecture',
      moduleId: 'architecture',
      label: 'Arquitetura & Padrões',
      icon: 'GitBranch',
      color: '#8b5cf6',
      defaultItems: microArchItems,
    },
    {
      id: 'infrastructure',
      moduleId: 'infrastructure',
      label: 'Infraestrutura & Deploy',
      icon: 'Server',
      color: '#f97316',
      defaultItems: microInfraItems,
    },
    {
      id: 'observability',
      moduleId: 'observability',
      label: 'Observabilidade',
      icon: 'Activity',
      color: '#14b8a6',
      defaultItems: microObservabilityItems,
    },
    {
      id: 'data',
      moduleId: 'data',
      label: 'Dados & Persistência',
      icon: 'Database',
      color: '#22c55e',
      defaultItems: microDataItems,
    },
    {
      id: 'security',
      moduleId: 'security',
      label: 'Segurança',
      icon: 'Lock',
      color: '#ef4444',
      defaultItems: microSecurityItems,
    },
    {
      id: 'testing',
      moduleId: 'testing',
      label: 'Testes',
      icon: 'FlaskConical',
      color: '#ec4899',
      defaultItems: [
        { id: 'micro-test-unit', title: 'Testes unitários por serviço', hint: 'Cada serviço com seus testes', priority: 'HIGH' as const },
        { id: 'micro-test-integration', title: 'Testes de integração', hint: 'Testar comunicação entre serviços', priority: 'HIGH' as const },
        { id: 'micro-test-contract', title: 'Contract testing', hint: 'Pact para garantir compatibilidade', priority: 'CRITICAL' as const },
        { id: 'micro-test-chaos', title: 'Chaos engineering', hint: 'Chaos Monkey, Litmus para resiliência', priority: 'MEDIUM' as const },
        { id: 'micro-test-load', title: 'Load testing', hint: 'k6 para testar sob carga', priority: 'HIGH' as const },
      ],
    },
    {
      id: 'documentation',
      moduleId: 'documentation',
      label: 'Documentação',
      icon: 'BookOpen',
      color: '#64748b',
      defaultItems: [
        { id: 'micro-doc-arch', title: 'Diagrama de arquitetura', hint: 'Mapa visual de todos os serviços', priority: 'CRITICAL' as const },
        { id: 'micro-doc-api', title: 'APIs documentadas', hint: 'OpenAPI/AsyncAPI por serviço', priority: 'HIGH' as const },
        { id: 'micro-doc-runbook', title: 'Runbooks de operação', hint: 'Como escalar, reiniciar, investigar', priority: 'HIGH' as const },
        { id: 'micro-doc-adr', title: 'ADRs', hint: 'Decisões arquiteturais documentadas', priority: 'MEDIUM' as const },
      ],
    },
  ];
}

// ═══════════════════════════════════════════════════════════
// EXPORTED PRESETS
// ═══════════════════════════════════════════════════════════

export const checkupPresets: CheckupPreset[] = [
  // ── Presets por Nível ──
  {
    id: 'basic',
    label: 'Básico',
    description: 'Essencial para qualquer projeto. Cobre a estrutura de pastas, segurança mínima, banco de dados e frontend com boas práticas fundamentais.',
    tagline: 'O alicerce sólido',
    icon: 'Shield',
    color: '#22c55e',
    gradient: 'linear-gradient(135deg, #22c55e, #16a34a)',
    category: 'level',
    recommendedFor: ['MVPs', 'Projetos pessoais', 'Protótipos', 'Hackathons'],
    wings: buildBasicWings(),
  },
  {
    id: 'intermediate',
    label: 'Intermediário',
    description: 'Tudo do Básico + testes, CI/CD, cache, segurança avançada e organização modular. Ideal para projetos profissionais em produção.',
    tagline: 'Pronto para produção',
    icon: 'Rocket',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    category: 'level',
    recommendedFor: ['SaaS', 'Apps em produção', 'Equipes pequenas', 'Startups'],
    wings: buildIntermediateWings(),
  },
  {
    id: 'advanced',
    label: 'Avançado',
    description: 'Tudo do Intermediário + Clean Architecture, monitoramento, documentação completa, deploy avançado e práticas enterprise.',
    tagline: 'Escala enterprise',
    icon: 'Crown',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
    category: 'level',
    recommendedFor: ['Grandes equipes', 'Enterprise', 'Microserviços', 'Alta escala'],
    wings: buildAdvancedWings(),
  },
  // ── Presets por Tipo de Projeto ──
  {
    id: 'rest-api',
    label: 'REST API Backend',
    description: 'Template focado em APIs RESTful robustas. Inclui padrões de endpoints, documentação Swagger, segurança e testes de integração.',
    tagline: 'API robusta e documentada',
    icon: 'Server',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    category: 'project-type',
    recommendedFor: ['APIs públicas', 'Backend de apps', 'Serviços REST', 'BFF'],
    wings: buildRestApiWings(),
  },
  {
    id: 'saas-fullstack',
    label: 'SaaS Fullstack',
    description: 'Checklist completo para SaaS: autenticação, multi-tenancy, billing com Stripe, dashboard e gestão de assinaturas.',
    tagline: 'Do zero ao MRR',
    icon: 'Building2',
    color: '#a855f7',
    gradient: 'linear-gradient(135deg, #a855f7, #7c3aed)',
    category: 'project-type',
    recommendedFor: ['SaaS B2B', 'SaaS B2C', 'Plataformas', 'Marketplaces'],
    wings: buildSaasWings(),
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    description: 'Do catálogo ao checkout. Inclui carrinho, gateway de pagamento, painel admin, controle de estoque e otimização de conversão.',
    tagline: 'Loja virtual completa',
    icon: 'ShoppingCart',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    category: 'project-type',
    recommendedFor: ['Lojas virtuais', 'Marketplaces', 'D2C', 'Dropshipping'],
    wings: buildEcommerceWings(),
  },
  {
    id: 'mobile-app',
    label: 'Mobile App',
    description: 'Template para React Native / Expo. Cobre navegação, features nativas, segurança mobile, build e publicação nas stores.',
    tagline: 'App nativo multiplataforma',
    icon: 'Smartphone',
    color: '#f43f5e',
    gradient: 'linear-gradient(135deg, #f43f5e, #e11d48)',
    category: 'project-type',
    recommendedFor: ['Apps iOS', 'Apps Android', 'React Native', 'Expo'],
    wings: buildMobileAppWings(),
  },
  {
    id: 'landing-page',
    label: 'Landing Page',
    description: 'Otimizado para conversão. Inclui SEO avançado, performance, analytics, design responsivo e tracking de conversão.',
    tagline: 'Conversão máxima',
    icon: 'Globe',
    color: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
    category: 'project-type',
    recommendedFor: ['Landing pages', 'Sites institucionais', 'Portfólios', 'Marketing'],
    wings: buildLandingPageWings(),
  },
  {
    id: 'microservices',
    label: 'Microserviços',
    description: 'Arquitetura distribuída completa. API Gateway, event-driven, observabilidade, service mesh e resiliência entre serviços.',
    tagline: 'Escala distribuída',
    icon: 'GitBranch',
    color: '#f97316',
    gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
    category: 'project-type',
    recommendedFor: ['Sistemas distribuídos', 'Alta escala', 'Times grandes', 'Enterprise'],
    wings: buildMicroservicesWings(),
  },
];

export function getPresetById(id: PresetLevel): CheckupPreset | undefined {
  return checkupPresets.find((p) => p.id === id);
}

export function getPresetsByCategory(category: PresetCategory): CheckupPreset[] {
  return checkupPresets.filter((p) => p.category === category);
}
