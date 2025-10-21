import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Modal } from '../components/Modal';
import { useFormStore } from '../store/useFormStore';
import { submitApplication } from '../utils/api';

export const Step3LoanParams: React.FC = () => {
  const navigate = useNavigate();
  const { personalData, workData, loanData, setLoanData, reset } = useFormStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoanData({ amount: parseInt(e.target.value) });
  };

  const handleTermChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoanData({ term: parseInt(e.target.value) });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError(null);

    try {
      await submitApplication({
        firstName: personalData.firstName,
        lastName: personalData.lastName,
      });

      setShowModal(true);
    } catch (err) {
      console.error('Error submitting application:', err);
      setError('Не удалось отправить заявку. Попробуйте еще раз.');
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    reset();
    navigate('/step-1');
  };

  return (
    <>
      <Layout
        currentStep={3}
        title="Параметры займа"
        subtitle="Выберите сумму и срок займа"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-4">
              Сумма займа
            </label>

            <div className="bg-gray-50 rounded-xl p-6 mb-4 text-center">
              <div className="text-4xl font-bold text-primary">
                ${loanData.amount}
              </div>
              <div className="text-sm text-gray-600 mt-1">сумма займа</div>
            </div>

            <input
              type="range"
              id="amount"
              min="200"
              max="1000"
              step="100"
              value={loanData.amount}
              onChange={handleAmountChange}
              className="w-full"
            />

            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>$200</span>
              <span>$1000</span>
            </div>
          </div>

          <div>
            <label htmlFor="term" className="block text-sm font-medium text-gray-700 mb-4">
              Срок займа
            </label>

            <div className="bg-gray-50 rounded-xl p-6 mb-4 text-center">
              <div className="text-4xl font-bold text-primary">
                {loanData.term} дней
              </div>
              <div className="text-sm text-gray-600 mt-1">срок займа</div>
            </div>

            <input
              type="range"
              id="term"
              min="10"
              max="30"
              step="1"
              value={loanData.term}
              onChange={handleTermChange}
              className="w-full"
            />

            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>10 дней</span>
              <span>30 дней</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary to-purple-600 rounded-xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-4 opacity-90">
              Сводка по заявке
            </h3>
            <div className="space-y-3">
              <SummaryRow
                label="ФИО:"
                value={`${personalData.lastName} ${personalData.firstName}`}
              />
              <SummaryRow label="Телефон:" value={personalData.phone} />
              <SummaryRow label="Место работы:" value={workData.workplace} />
              <SummaryRow label="Адрес:" value={workData.address} />
              <div className="border-t border-white/20 pt-3 mt-3">
                <SummaryRow label="Сумма:" value={`$${loanData.amount}`} />
                <SummaryRow label="Срок:" value={`${loanData.term} дней`} />
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate('/step-2')}
              disabled={loading}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Назад
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Отправка...
                </>
              ) : (
                'Подать заявку ✓'
              )}
            </button>
          </div>
        </form>
      </Layout>

      <Modal isOpen={showModal} onClose={handleModalClose} />
    </>
  );
};

interface SummaryRowProps {
  label: string;
  value: string;
}

const SummaryRow: React.FC<SummaryRowProps> = ({ label, value }) => (
  <div className="flex justify-between items-start">
    <span className="text-sm opacity-90">{label}</span>
    <span className="text-sm font-semibold text-right ml-4">{value}</span>
  </div>
);
