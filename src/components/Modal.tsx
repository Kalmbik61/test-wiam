import React, { useEffect } from 'react';
import { useFormStore } from '../store/useFormStore';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const { personalData, loanData } = useFormStore();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 md:p-12 text-center slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center scale-in">
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Поздравляем!
        </h2>

        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          Поздравляем,{' '}
          <span className="font-semibold text-primary">
            {personalData.lastName} {personalData.firstName}
          </span>
          .<br />
          Вам одобрена{' '}
          <span className="font-semibold text-primary">
            ${loanData.amount}
          </span>{' '}
          на{' '}
          <span className="font-semibold text-primary">
            {loanData.term} дней
          </span>
          .
        </p>

        <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
          <div className="space-y-3">
            <DetailRow label="Сумма:" value={`$${loanData.amount}`} />
            <DetailRow label="Срок:" value={`${loanData.term} дней`} />
            <DetailRow
              label="ФИО:"
              value={`${personalData.lastName} ${personalData.firstName}`}
            />
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-primary hover:bg-primary-hover active:bg-primary-active text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg"
        >
          Отлично!
        </button>
      </div>
    </div>
  );
};

interface DetailRowProps {
  label: string;
  value: string;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="text-sm text-gray-600">{label}</span>
    <span className="text-sm font-semibold text-gray-900">{value}</span>
  </div>
);
