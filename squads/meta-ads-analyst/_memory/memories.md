# Squad Memory — meta-ads-analyst

## Run 2026-04-07

### Bug Corrigido
A coleta de dados (Marco Metrics) retornava spend acumulado (lifetime) em vez do spend do dia porque o parâmetro `time_range` não estava sendo aplicado nas chamadas de campanhas/adsets/ads. **Sempre aplicar `time_range={"since":"YYYY-MM-DD","until":"YYYY-MM-DD"}` em TODOS os chamados de insights.**

### Preferências do Usuário
- **REGRA OBRIGATÓRIA:** Sempre perguntar no checkpoint inicial (step-01) se o usuário quer: (1) apenas campanhas, (2) apenas criativos, ou (3) ambos. Padrão: apenas campanhas.
- Wil quer relatórios rápidos; análise de criativos é sob demanda

### Dados da Conta (2026-04-07)
- Ad Account: act_939596235212855 (CA 2 | SEGREDO DO DIGITAL)
- Produto: OPENCLAW - MASTERCLASS
- ROAS meta: 2,0x
- Modelo atual: ~94% budget em RMKT, ~6% em topo de funil (insustentável no longo prazo)
- Gap crítico identificado: 38,8% dos cliques não chegam à LP — investigar problema técnico
