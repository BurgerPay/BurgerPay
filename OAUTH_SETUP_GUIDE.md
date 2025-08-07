# Guia de Configuração OAuth - BurgerPay

## Como Configurar Autenticação Google e Apple

### ✅ Status Atual
- ✅ Sistema de autenticação por telefone funcionando
- ✅ Criação de contas com carteira e conta bancária automática
- ✅ Infraestrutura OAuth implementada
- 🔧 Aguardando credenciais Google/Apple para ativação

### 1. Configuração Google OAuth

#### Passo 1: Criar Projeto no Google Cloud Console
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione existente
3. Ative a API "Google+ API" ou "People API"

#### Passo 2: Configurar OAuth 2.0
1. Vá para "Credenciais" → "Criar credenciais" → "ID do cliente OAuth 2.0"
2. Tipo de aplicativo: "Aplicativo da Web"
3. Adicionar URIs de redirecionamento:
   - `http://localhost:5000/api/simple-auth/google/callback` (desenvolvimento)
   - `https://seudominio.com/api/simple-auth/google/callback` (produção)

#### Passo 3: Obter Credenciais
- **GOOGLE_CLIENT_ID**: ID do cliente (ex: `123456789.apps.googleusercontent.com`)
- **GOOGLE_CLIENT_SECRET**: Segredo do cliente (ex: `GOCSPX-xxxxxxxxxxxx`)

### 2. Configuração Apple OAuth (Opcional - Mais Complexo)

#### Requisitos
- Conta Apple Developer (paga - $99/ano)
- App ID registrado
- Certificados configurados

#### Passos Básicos
1. Acesse [Apple Developer Console](https://developer.apple.com/)
2. Configure "Sign in with Apple" para seu App ID
3. Crie Service ID para web authentication
4. Configure domínios e redirect URLs

### 3. Como Ativar no BurgerPay

#### Opção 1: Arquivo .env (Recomendado)
```bash
# Copie .env.example para .env
cp .env.example .env

# Edite o arquivo .env com suas credenciais:
GOOGLE_CLIENT_ID=seu_google_client_id
GOOGLE_CLIENT_SECRET=seu_google_client_secret
```

#### Opção 2: Variáveis de Ambiente do Replit
1. Clique em "Tools" → "Secrets"
2. Adicione as chaves:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`

### 4. Como Testar

#### Com Credenciais Google:
1. Configure as variáveis de ambiente
2. Reinicie o servidor (workflow)
3. Vá para `/signin`
4. Clique no botão "Continue with Google"
5. Será redirecionado para Google → autorização → retorno para dashboard

#### Sem Credenciais (Estado Atual):
- Botões Google/Apple são exibidos mas mostram erro
- Sistema de telefone continua funcionando normalmente
- Logs mostram "Google OAuth não configurado"

### 5. Fluxo de Autenticação OAuth

```
1. Usuário clica "Continue with Google"
   ↓
2. Redirecionamento para Google
   ↓  
3. Usuário autoriza aplicação
   ↓
4. Google redireciona para /api/simple-auth/google/callback
   ↓
5. Servidor:
   - Cria usuário se não existir
   - Cria conta bancária (R$ 1.000 inicial)
   - Cria carteira cripto (BURGER, BTC, ETH, etc.)
   ↓
6. Redirecionamento para /dashboard com dados do usuário
```

### 6. Benefícios do OAuth

#### Para Usuários:
- ✅ Login com 1 clique
- ✅ Sem necessidade de lembrar senha
- ✅ Dados seguros (Google/Apple não veem dados bancários)
- ✅ Registro automático completo

#### Para BurgerPay:
- ✅ Redução de abandonos no registro
- ✅ Verificação automática de email
- ✅ Dados de perfil automáticos
- ✅ Experiência premium

### 7. Próximos Passos

#### Para Ativar Google OAuth:
1. 📋 Criar projeto no Google Cloud Console
2. 🔑 Obter credenciais (Client ID + Secret)
3. 🔧 Adicionar às variáveis de ambiente
4. 🚀 Reiniciar servidor

#### Para Ativar Apple OAuth:
1. 💳 Conta Apple Developer ($99/ano)
2. 📱 Configurar App ID e Service ID
3. 🔐 Obter credenciais Apple
4. 🔧 Configurar certificados

### 8. Status de Segurança

✅ **Implementado:**
- Autenticação segura via OAuth 2.0
- Criação automática de contas com saldos iniciais
- Proteção contra duplicatas (email único)
- Sessões seguras com Passport.js
- Redirecionamento seguro pós-autenticação

✅ **Pronto para Produção:**
- Infraestrutura OAuth completa
- Tratamento de erros robusto
- Fallback para autenticação por telefone
- Logs de auditoria

### 9. Demonstração

**Estado Atual (Sem Credenciais OAuth):**
- Botões Google/Apple visíveis na tela de login
- Mostram mensagem de erro ao clicar
- Sistema de telefone funciona perfeitamente

**Com Credenciais OAuth:**
- Botões funcionais com redirecionamento
- Login automático com criação de conta
- Experiência premium completa

---

## 🚀 Próxima Etapa: Conseguir Credenciais Google

Para ativar completamente o OAuth, precisamos:
1. Criar projeto no Google Cloud Console
2. Configurar OAuth 2.0 credentials
3. Adicionar credenciais ao BurgerPay
4. Testar fluxo completo

**Tempo estimado**: 15-30 minutos para Google OAuth
**Complexidade**: Baixa (Google) / Alta (Apple)