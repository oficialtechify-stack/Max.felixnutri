import { X, Shield } from 'lucide-react';

interface LegalModalProps {
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export default function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-zinc-950 border border-zinc-700 rounded-3xl p-6 sm:p-8 max-w-2xl w-full text-white shadow-2xl relative max-h-[85vh] overflow-y-auto text-left">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-amber-400 mb-4">
          <Shield className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider">
            {type === 'terms' ? 'Termos de Uso do Serviço' : 'Política de Privacidade & LGPD'}
          </span>
        </div>

        <h3 className="text-xl font-extrabold mb-4 text-white">
          {type === 'terms' ? 'Termos de Uso - Consultoria Nutricional Dr. Max Félix' : 'Política de Privacidade e Proteção de Dados'}
        </h3>

        <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          {type === 'terms' ? (
            <>
              <p>
                1. <strong>Natureza do Serviço</strong>: A Consultoria Nutricional prestada pelo Dr. Max Félix (CRN-49736) compreende a avaliação do perfil do paciente, prescrição de planejamento alimentar individualizado, orientações de suplementação e suporte para alcance de metas de emagrecimento e hipertrofia.
              </p>
              <p>
                2. <strong>Garantia Incondicional de 7 Dias</strong>: Em conformidade com o Código de Defesa do Consumidor e nosso compromisso de qualidade, você pode solicitar cancelamento e reembolso total em até 7 dias corridos após a contratação.
              </p>
              <p>
                3. <strong>Compromisso do Paciente</strong>: Os resultados dependem diretamente do seguimento correto das orientações nutricionais e de estilo de vida estabelecidas pelo profissional.
              </p>
            </>
          ) : (
            <>
              <p>
                1. <strong>Coleta de Dados</strong>: Coletamos apenas as informações estritamente necessárias para a elaboração do seu plano alimentar e contato direto (nome, e-mail, telefone/WhatsApp, medidas corporais, histórico clínico e alimentar).
              </p>
              <p>
                2. <strong>Sigilo Profissional e LGPD</strong>: Seus dados de saúde e fotos são estritamente confidenciais e protegidos pelas normas do Conselho Federal de Nutricionistas (CFN) e pela Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
              </p>
              <p>
                3. <strong>Não Compartilhamento</strong>: Não vendemos nem compartilhamos seus dados com terceiros ou anunciantes.
              </p>
            </>
          )}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 font-bold text-sm text-white transition-colors cursor-pointer"
        >
          Entendido e Fechar
        </button>
      </div>
    </div>
  );
}
