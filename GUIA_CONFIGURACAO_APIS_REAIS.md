# 🚀 GUIA COMPLETO: CONFIGURAÇÃO DE APIs REAIS

## Sistema Operacional: BurgerPay REAL

Agora você pode usar **SMS reais** e **transferências de criptomoedas reais** no BurgerPay. O sistema está configurado com 3 provedores de SMS (MessageBird 90% mais barato que Twilio) e integração completa com Binance API para saques on-chain reais.

---

## 📱 CONFIGURAÇÃO SMS REAL (3 Opções)

### Opção 1: MessageBird (RECOMENDADO - 90% mais barato)
```bash
# Crie conta em: https://www.messagebird.com/
# Obtenha sua API Key no dashboard
export MESSAGEBIRD_API_KEY="live_xxxxxxxxxxxxxxxxx"
```

**Vantagens:**
- 90% mais barato que Twilio ($0.003 vs $0.0083 por SMS)
- Preços disruptivos para competir com Twilio
- Fácil integração omnicanal (SMS + WhatsApp)
- 99.95% SLA garantido

### Opção 2: Twilio (Global)
```bash
# Crie conta em: https://www.twilio.com/
export TWILIO_ACCOUNT_SID="ACxxxxxxxxxxxxxxxxx"
export TWILIO_AUTH_TOKEN="xxxxxxxxxxxxxxxxx"
export TWILIO_PHONE_NUMBER="+12345678900"
```

### Opção 3: SMS Dev (Brasil)
```bash
# Crie conta em: https://www.smsdev.com.br/
export SMSDEV_API_KEY="xxxxxxxxxxxxxxxxx"
```

**Vantagens:**
- +10 anos experiência no Brasil
- Entrega garantida em até 10 segundos
- Sem planos mensais, paga apenas por SMS usado

---

## 💰 CONFIGURAÇÃO CRYPTO REAL (Binance)

### 1. Criar API Key na Binance
1. Login na Binance: https://www.binance.com/
2. Vá em Account → API Management
3. Crie nova API Key com permissões:
   - ✅ Spot & Margin Trading
   - ✅ Futures Trading
   - ✅ **Enable Withdrawals** (IMPORTANTE!)

### 2. Configurar Variáveis de Ambiente
```bash
export BINANCE_API_KEY="xxxxxxxxxxxxxxxxx"
export BINANCE_API_SECRET="xxxxxxxxxxxxxxxxx"
```

### 3. IMPORTANTE: Pré-aprovar Endereços
- **OBRIGATÓRIO**: Você deve primeiro fazer um saque via website para cada endereço
- Binance exige email de confirmação antes de usar API
- Só depois pode usar a API para sacar para esse endereço

### 4. Configurar 2FA
- Enable 2FA na conta Binance
- É obrigatório para saques via API

---

## 🧪 COMO TESTAR O SISTEMA

### 1. Acesse a Página de Testes
```
http://localhost:5000/real-transfers-page
```

### 2. Teste SMS Real
1. Digite seu número de telefone (formato: +5511999999999)
2. Clique "Enviar SMS"
3. Você receberá um SMS real com código de 6 dígitos
4. Digite o código e clique "Verificar Código"

### 3. Teste Crypto Real
1. Veja seus saldos reais da Binance
2. Digite um endereço de destino válido
3. Digite a quantidade (CUIDADO: É REAL!)
4. Clique "Fazer Saque Real"

---

## 📊 STATUS DOS SERVIÇOS

### Verificar Status
```bash
curl http://localhost:5000/api/real/status
```

### Response Exemplo:
```json
{
  "sms": {
    "configured": true,
    "provider": "MessageBird",
    "available": true
  },
  "crypto": {
    "configured": true,
    "provider": "Binance",
    "available": true
  },
  "timestamp": "2025-07-30T20:19:00.000Z"
}
```

---

## 🔥 ENDPOINTS DISPONÍVEIS

### SMS
- `POST /api/real/sms/send` - Enviar SMS
- `POST /api/real/sms/verify` - Verificar código

### Crypto
- `POST /api/real/crypto/withdraw` - Saque real
- `GET /api/real/crypto/balance/:currency` - Saldo individual
- `GET /api/real/crypto/balances` - Todos os saldos
- `GET /api/real/crypto/history` - Histórico de saques
- `POST /api/real/crypto/validate-address` - Validar endereço

### Status
- `GET /api/real/status` - Status dos serviços

---

## ⚠️ AVISOS IMPORTANTES

### SMS
- **Custos reais**: MessageBird ~$0.003, Twilio ~$0.0083, SMS Dev ~R$0.05
- **Rate limits**: Respeite limites dos provedores
- **Números brasileiros**: Use formato +5511999999999

### Crypto
- **SAQUES REAIS**: Cuidado com endereços, são irreversíveis
- **Fees da rede**: Bitcoin ~$2-10, Ethereum ~$1-5, BSC ~$0.1
- **Tempo**: Bitcoin 10-60min, Ethereum 1-5min, BSC 3-5seg
- **Mínimos**: BTC 0.001, ETH 0.01, USDT 10

---

## 💡 PRÓXIMOS PASSOS

1. **Configure MessageBird** (mais barato)
2. **Configure Binance API** (cuidado com endereços)
3. **Teste com valores pequenos** primeiro
4. **Monitore os logs** no terminal
5. **Verificar saldos** antes de saques grandes

---

## 🎯 RESULTADO FINAL

Com essas configurações você terá:
- ✅ SMS reais custando 90% menos que Twilio
- ✅ Saques de Bitcoin, Ethereum, Solana, USDT reais
- ✅ Sistema pronto para transferências de dinheiro real
- ✅ Interface profissional para VC/Mercado Bitcoin

**AGORA É REAL, NÃO É MAIS MVP!** 🚀