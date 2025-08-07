# BurgerPay MVP - Implementação de Segurança Básica

## GAPS DE SEGURANÇA CRÍTICOS

### 1. Password Hashing Inadequado
**Problema:** SHA-256 simples sem salt
**Solução:** bcrypt com salt rounds altos

### 2. Sem Rate Limiting
**Problema:** APIs vulneráveis a brute force
**Solução:** express-rate-limit

### 3. Sem 2FA Real
**Problema:** Apenas toggle visual
**Solução:** TOTP com speakeasy

### 4. Seed Phrases Não Seguras
**Problema:** crypto-js básico
**Solução:** node.js crypto com chaves derivadas

### 5. Sem Validação de Input
**Problema:** Possível SQL injection
**Solução:** Joi/Zod validation

## IMPLEMENTAÇÃO IMEDIATA (24-48h)

### Instalar dependências de segurança:
```bash
npm install bcrypt speakeasy qrcode express-rate-limit helmet joi
npm install @types/bcrypt @types/speakeasy
```

### 1. Password Security (server/auth.ts)
```typescript
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
```

### 2. Rate Limiting (server/middleware.ts)
```typescript
import rateLimit from 'express-rate-limit';

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: 'Too many login attempts',
  standardHeaders: true,
  legacyHeaders: false,
});

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100, // 100 requests per 15 minutes
});
```

### 3. 2FA Implementation (server/twofa.ts)
```typescript
import speakeasy from 'speakeasy';
import QRCode from 'qrcode';

export function generateSecret(userEmail: string) {
  return speakeasy.generateSecret({
    name: `BurgerPay (${userEmail})`,
    issuer: 'BurgerPay',
    length: 20,
  });
}

export function generateQRCode(secret: string): Promise<string> {
  return QRCode.toDataURL(secret);
}

export function verifyToken(token: string, secret: string): boolean {
  return speakeasy.totp.verify({
    secret,
    encoding: 'base32',
    token,
    window: 2,
  });
}
```

### 4. Input Validation (server/validation.ts)
```typescript
import Joi from 'joi';

export const loginSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().min(8).pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])')).required(),
});

export const transferSchema = Joi.object({
  amount: Joi.number().positive().precision(8).required(),
  currency: Joi.string().valid('BTC', 'ETH', 'SOL', 'USDT', 'BURGER').required(),
  toAddress: Joi.string().required(),
  network: Joi.string().required(),
});
```

### 5. Security Headers (server/index.ts)
```typescript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
}));
```

### 6. Environment Secrets
```bash
# .env
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars
ENCRYPTION_KEY=your_32_char_encryption_key_here
DATABASE_URL=your_production_database_url
BINANCE_PAY_API_KEY=your_binance_api_key
BINANCE_PAY_SECRET=your_binance_secret
```

## CHECKLIST DE SEGURANÇA MVP

### Backend Security ✅
- [ ] Implementar bcrypt para passwords
- [ ] Adicionar rate limiting em todas APIs
- [ ] Implementar 2FA real com TOTP
- [ ] Validação robusta de input
- [ ] Headers de segurança (helmet)
- [ ] JWT com expire time curto
- [ ] Logs de auditoria básicos
- [ ] Criptografia adequada para seed phrases

### Database Security ✅
- [ ] Conexões SSL obrigatórias
- [ ] Backup automático diário
- [ ] Access controls (não usar admin user)
- [ ] Query logging habilitado
- [ ] Índices em campos críticos

### API Security ✅
- [ ] CORS configurado adequadamente
- [ ] Request/Response size limits
- [ ] Timeout configurations
- [ ] Error handling sem exposição de stack traces
- [ ] API versioning

### Frontend Security ✅
- [ ] Sanitização de inputs
- [ ] CSP headers
- [ ] Secure storage (não localStorage para tokens)
- [ ] Auto-logout após inatividade
- [ ] Loading states para prevenir double-clicks

## TESTING DE SEGURANÇA

### Ferramentas Recomendadas:
1. **OWASP ZAP** - Security scanning
2. **npm audit** - Dependency vulnerabilities  
3. **Snyk** - Code security analysis
4. **Postman** - API testing with security scenarios

### Testes Manuais:
1. SQL Injection attempts
2. XSS payload testing
3. CSRF protection verification
4. Rate limiting validation
5. 2FA bypass attempts

## TIMELINE DE IMPLEMENTAÇÃO

### Dia 1-2: Core Security
- Password hashing with bcrypt
- Rate limiting implementation
- Basic input validation
- Security headers

### Dia 3-4: Authentication Enhancement
- 2FA implementation
- JWT improvement
- Session management
- Audit logging

### Dia 5-7: Testing & Validation
- Security testing
- Penetration testing básico
- Code review de segurança
- Documentation update

## INVESTIMENTO ESTIMADO
- **Desenvolvimento**: 1 senior dev × 1 semana = $5K
- **Security audit**: $2K - $5K
- **Tools/Infrastructure**: $1K
- **Total**: $8K - $11K

## APÓS MVP SECURITY
Com essas implementações básicas, o BurgerPay estará 70% mais seguro, mas ainda precisará de:
1. Professional security audit
2. Penetration testing
3. Compliance assessment
4. Insurance evaluation
5. Legal review

**O MVP security é essencial antes de qualquer teste com usuários reais ou dinheiro real.**