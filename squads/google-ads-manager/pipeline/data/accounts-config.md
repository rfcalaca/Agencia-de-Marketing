# Configuração de Contas Google Ads

## Como Configurar uma Conta

Para cada conta Google Ads que você quer gerenciar, preencha uma entrada abaixo.
As credenciais OAuth são geradas uma vez e armazenadas como variáveis de ambiente ou arquivo de token.

## Contas Configuradas

### Conta 1 — [PREENCHER: Nome da Conta]
```yaml
name: "Nome Amigável"
customer_id: "XXX-XXX-XXXX"          # Customer ID do Google Ads (sem hífens: XXXXXXXXXX)
login_customer_id: ""                  # Deixar vazio (não é MCC)
credentials_file: "~/.google-ads/account1-token.json"
google_account: "email@gmail.com"     # Email da conta Google
currency: "BRL"
timezone: "America/Sao_Paulo"
notes: "Conta principal — [produto/empresa]"
```

### Conta 2 — [PREENCHER: Nome da Conta]
```yaml
name: "Nome Amigável 2"
customer_id: "YYY-YYY-YYYY"
login_customer_id: ""
credentials_file: "~/.google-ads/account2-token.json"
google_account: "outroemail@gmail.com"
currency: "BRL"
timezone: "America/Sao_Paulo"
notes: "Conta — [produto/empresa]"
```

## Como Gerar as Credenciais OAuth

### Passo 1 — Instalar a biblioteca Google Ads
```bash
pip install google-ads
```

### Passo 2 — Criar projeto no Google Cloud Console
1. Acesse console.cloud.google.com
2. Crie um projeto novo ou use existente
3. Ative a API "Google Ads API"
4. Em "Credentials", crie um OAuth 2.0 Client ID (tipo: Desktop app)
5. Baixe o client_secret.json

### Passo 3 — Configurar google-ads.yaml
Crie o arquivo `~/.google-ads/google-ads.yaml`:
```yaml
developer_token: "SEU_DEVELOPER_TOKEN"
client_id: "SEU_CLIENT_ID.apps.googleusercontent.com"
client_secret: "SEU_CLIENT_SECRET"
refresh_token: "SERÁ_GERADO_NO_PASSO_4"
login_customer_id: ""
```

### Passo 4 — Gerar o Refresh Token
```bash
python -c "
from google_auth_oauthlib.flow import InstalledAppFlow
flow = InstalledAppFlow.from_client_secrets_file(
    'client_secret.json',
    scopes=['https://www.googleapis.com/auth/adwords']
)
credentials = flow.run_local_server()
print('Refresh token:', credentials.refresh_token)
"
```
Copie o refresh token gerado e coloque no google-ads.yaml.

### Passo 5 — Obter o Developer Token
1. Acesse sua conta Google Ads
2. Vá em: Ferramentas > Central de API
3. Solicite acesso à API (pode levar alguns dias para aprovação)
4. Após aprovação, copie o Developer Token

## Variáveis de Ambiente (Alternativa ao google-ads.yaml)

Você pode usar variáveis de ambiente em vez de arquivo:
```bash
export GOOGLE_ADS_DEVELOPER_TOKEN="seu_token"
export GOOGLE_ADS_CLIENT_ID="seu_client_id"
export GOOGLE_ADS_CLIENT_SECRET="seu_client_secret"
export GOOGLE_ADS_REFRESH_TOKEN="seu_refresh_token"
```

## Estrutura de Script de Conexão

O André Auditor usa este padrão para conectar a cada conta:
```python
from google.ads.googleads.client import GoogleAdsClient

def get_client(customer_id: str, credentials_file: str = None):
    """Retorna client autenticado para uma conta específica."""
    if credentials_file:
        client = GoogleAdsClient.load_from_storage(credentials_file)
    else:
        client = GoogleAdsClient.load_from_env()
    return client, customer_id.replace("-", "")
```
