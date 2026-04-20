import { CalendarDays, DollarSign, Users, Package, FileText, BarChart3, CreditCard, ClipboardList } from "lucide-react";

export function Recursos() {
  const recursos = [
    {
      icon: <CalendarDays className="w-10 h-10 text-[#B87333]" />,
      title: "Agendamento Inteligente",
      desc: "Chatbot para agendamentos, calendario sincronizado entre celular e computador, cores, bloqueios e recorrencia."
    },
    {
      icon: <ClipboardList className="w-10 h-10 text-[#B87333]" />,
      title: "Comandas Digitais",
      desc: "Controle de comandas em tempo real com integracao ao caixa e historico de vendas."
    },
    {
      icon: <DollarSign className="w-10 h-10 text-[#B87333]" />,
      title: "Gestao Financeira Completa",
      desc: "Fluxo de caixa, contas a pagar e receber, PDV, descontos, gift cards e emissao de nota."
    },
    {
      icon: <Package className="w-10 h-10 text-[#B87333]" />,
      title: "Controle de Estoque e Fornecedores",
      desc: "Alertas de estoque minimo, cadastro de produtos e historico de fornecedores."
    },
    {
      icon: <Users className="w-10 h-10 text-[#B87333]" />,
      title: "Cadastro de Clientes",
      desc: "Historico detalhado para fidelizacao e personalizacao do atendimento."
    },
    {
      icon: <CreditCard className="w-10 h-10 text-[#B87333]" />,
      title: "Pacotes & Assinaturas",
      desc: "Pacotes de servicos e programas de assinatura para aumentar o faturamento."
    },
    {
      icon: <BarChart3 className="w-10 h-10 text-[#B87333]" />,
      title: "Relatorios e Analises",
      desc: "Relatorios automaticos de vendas, comissoes e dashboards para analise de dados."
    },
    {
      icon: <FileText className="w-10 h-10 text-[#B87333]" />,
      title: "Gestao de Equipe",
      desc: "Agenda individual, login proprio e configuracao personalizada de dias e horarios."
    }
  ];

  return (
    <section id="recursos" className="bg-white py-16">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Recursos que fazem sua barbearia crescer
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {recursos.map((item, i) => (
            <div
              key={i}
              className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="font-bold text-xl mb-2 text-[#36454F]">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
