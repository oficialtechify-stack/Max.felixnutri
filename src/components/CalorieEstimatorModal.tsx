import { useState } from 'react';
import { Calculator, X, Sparkles, Flame, Dumbbell, Heart, ArrowRight } from 'lucide-react';
import { DOCTOR_INFO } from '../data/nutritionData';

interface CalorieEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalorieEstimatorModal({ isOpen, onClose }: CalorieEstimatorModalProps) {
  const [weight, setWeight] = useState<string>('75');
  const [height, setHeight] = useState<string>('175');
  const [age, setAge] = useState<string>('28');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [goal, setGoal] = useState<'fat_loss' | 'muscle_gain' | 'maintenance'>('fat_loss');
  const [activity, setActivity] = useState<number>(1.4);
  const [calculated, setCalculated] = useState(false);

  if (!isOpen) return null;

  const numWeight = parseFloat(weight) || 70;
  const numHeight = parseFloat(height) || 170;
  const numAge = parseFloat(age) || 25;

  // Harris-Benedict BMR calculation
  let bmr = 0;
  if (gender === 'male') {
    bmr = 88.362 + 13.397 * numWeight + 4.799 * numHeight - 5.677 * numAge;
  } else {
    bmr = 447.593 + 9.247 * numWeight + 3.098 * numHeight - 4.33 * numAge;
  }

  const tdee = Math.round(bmr * activity);
  let targetCalories = tdee;
  if (goal === 'fat_loss') targetCalories = Math.round(tdee - 450);
  if (goal === 'muscle_gain') targetCalories = Math.round(tdee + 350);

  // BMI
  const heightM = numHeight / 100;
  const bmi = (numWeight / (heightM * heightM)).toFixed(1);

  const protein = Math.round(numWeight * (goal === 'fat_loss' ? 2.2 : 2.0));
  const fats = Math.round(numWeight * 0.8);
  const carbs = Math.round((targetCalories - protein * 4 - fats * 9) / 4);

  const waMessage = encodeURIComponent(
    `Olá Dr. Max Félix! Fiz a simulação de metas no seu site:\n- Peso: ${numWeight}kg\n- Altura: ${numHeight}cm\n- Meta: ${
      goal === 'fat_loss' ? 'Emagrecimento & Definição' : goal === 'muscle_gain' ? 'Hipertrofia' : 'Saúde Geral'
    }\n- Calorias Estimadas: ~${targetCalories} kcal\n\nGostaria de iniciar minha consultoria personalizada!`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-zinc-950 border border-amber-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-white shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-amber-400 mb-2">
          <Calculator className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Simulador Metabólico Gratuito</span>
        </div>

        <h3 className="text-xl font-extrabold mb-4">
          Descubra sua Estimativa de Calorias e Metas
        </h3>

        <div className="space-y-4 text-left text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-1">Seu Sexo</label>
              <div className="flex rounded-xl bg-zinc-900 border border-zinc-800 p-1">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg ${
                    gender === 'male' ? 'bg-amber-500 text-black' : 'text-zinc-400'
                  }`}
                >
                  Masculino
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg ${
                    gender === 'female' ? 'bg-amber-500 text-black' : 'text-zinc-400'
                  }`}
                >
                  Feminino
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-1">Idade</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-1">Peso Atual (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-1">Altura (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-zinc-400 font-medium block mb-1">Seu Objetivo Principal</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setGoal('fat_loss')}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                  goal === 'fat_loss'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                }`}
              >
                🔥 Secar Gordura
              </button>
              <button
                type="button"
                onClick={() => setGoal('muscle_gain')}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                  goal === 'muscle_gain'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                }`}
              >
                💪 Ganhar Massa
              </button>
              <button
                type="button"
                onClick={() => setGoal('maintenance')}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                  goal === 'maintenance'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                }`}
              >
                ⚖️ Manutenção
              </button>
            </div>
          </div>

          {/* Results Box */}
          <div className="mt-4 p-4 rounded-2xl bg-zinc-900 border border-amber-500/30 text-center">
            <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
              Meta Calórica Diária Sugerida
            </p>
            <div className="text-3xl font-black text-amber-400 my-1">
              ~{targetCalories} <span className="text-sm font-normal text-zinc-300">kcal/dia</span>
            </div>
            <p className="text-[11px] text-zinc-400">
              IMC Calculado: <strong className="text-white">{bmi}</strong> • Proteína ideal: <strong className="text-emerald-400">{protein}g/dia</strong>
            </p>
          </div>

          <a
            href={`https://wa.me/${DOCTOR_INFO.whatsappNumber}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#d0ad32] to-[#cc7e0a] text-black font-extrabold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg cursor-pointer"
          >
            <span>ENVIAR MINHA META PARA O DR. MAX</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
