export const projetos = [
  {
    id: 1,
    titulo: 'Lembrete de consultas pelo WhatsApp',
    local: 'Ambulatório de Medicina do CEUMA',
    descricao:
      'Automação no n8n que roda todo dia às 8h, busca os agendamentos no TOTVS RM e envia o lembrete pelo WhatsApp 15 dias antes e 1 dia antes da consulta.',
    tecnologias: ['n8n', 'TOTVS RM', 'Chatwoot', 'WhatsApp'],
  },
  {
    id: 2,
    titulo: 'Régua de comunicação da rematrícula',
    local: 'Rematrícula dos alunos',
    descricao:
      'Mensagens automáticas enviadas ao aluno de acordo com a situação dele na rematrícula, como contrato assinado, pendência financeira e rematrícula paga.',
    tecnologias: ['TOTVS RM', 'Fórmula Visual', 'n8n', 'Dashboard'],
  },
  {
    id: 3,
    titulo: 'Alerta de ASO pendente ou a vencer',
    local: 'SESMT, saúde ocupacional',
    descricao:
      'Alerta por e-mail para funcionários com o exame ocupacional pendente ou perto de vencer, usando sentenças SQL e Fórmula Visual no TOTVS RM.',
    tecnologias: ['TOTVS RM', 'SQL', 'Fórmula Visual', 'E-mail'],
  },
]

export const habilidades = ['React', 'Tailwind CSS', 'JavaScript', 'Python', 'SQL Server', 'n8n', 'APIs REST', 'Power BI']
