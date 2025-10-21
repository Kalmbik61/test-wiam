import React, { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import InputMask from "react-input-mask";
import clsx from "clsx";
import { Layout } from "../components/Layout";
import { useFormStore } from "../store/useFormStore";
import { ValidationErrors } from "../store/types";
import { validateStep1, hasErrors } from "../utils/validation";

/**
 * Использует react-input-mask для форматирования телефона (0XXX XXX XXX)
 * Почему react-input-mask?
 * - Простая и надежная библиотека
 * - Легкая настройка маски
 * - Хорошая TypeScript поддержка
 *
 * Использует clsx для условных классов
 * Почему clsx?
 * - Улучшает читаемость кода
 * - Легковесная
 * - Удобная работа с условными классами
 */
export const Step1PersonalData: React.FC = () => {
  const navigate = useNavigate();
  const { personalData, setPersonalData } = useFormStore();

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setPersonalData({ [name]: value });

    if (errors[name as keyof ValidationErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateStep1(personalData);

    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      setTouched({
        phone: true,
        firstName: true,
        lastName: true,
        gender: true,
      });
      return;
    }

    navigate("/step-2");
  };

  const showError = (field: keyof ValidationErrors) =>
    touched[field] && errors[field];

  return (
    <Layout
      currentStep={1}
      title="Личные данные"
      subtitle="Заполните ваши личные данные"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Телефон <span className="text-red-500">*</span>
          </label>
          <InputMask
            mask="0999 999 999"
            value={personalData.phone}
            onChange={handleChange}
            onBlur={() => handleBlur("phone")}
          >
            {(inputProps: any) => (
              <input
                {...inputProps}
                type="tel"
                id="phone"
                name="phone"
                placeholder="0999 999 999"
                className={clsx(
                  "w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
                  {
                    "border-red-500 focus:border-red-500": showError("phone"),
                    "border-gray-300 focus:border-primary": !showError("phone"),
                  }
                )}
              />
            )}
          </InputMask>
          {showError("phone") && (
            <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">Формат: 0XXX XXX XXX</p>
        </div>

        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Имя <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={personalData.firstName}
            onChange={handleChange}
            onBlur={() => handleBlur("firstName")}
            placeholder="Иван"
            className={clsx(
              "w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
              {
                "border-red-500 focus:border-red-500": showError("firstName"),
                "border-gray-300 focus:border-primary": !showError("firstName"),
              }
            )}
          />
          {showError("firstName") && (
            <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="lastName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Фамилия <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={personalData.lastName}
            onChange={handleChange}
            onBlur={() => handleBlur("lastName")}
            placeholder="Иванов"
            className={clsx(
              "w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
              {
                "border-red-500 focus:border-red-500": showError("lastName"),
                "border-gray-300 focus:border-primary": !showError("lastName"),
              }
            )}
          />
          {showError("lastName") && (
            <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="gender"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Пол <span className="text-red-500">*</span>
          </label>
          <select
            id="gender"
            name="gender"
            value={personalData.gender}
            onChange={handleChange}
            onBlur={() => handleBlur("gender")}
            className={clsx(
              "w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer",
              {
                "border-red-500 focus:border-red-500": showError("gender"),
                "border-gray-300 focus:border-primary": !showError("gender"),
              }
            )}
          >
            <option value="">Выберите пол</option>
            <option value="male">Мужской</option>
            <option value="female">Женский</option>
          </select>
          {showError("gender") && (
            <p className="mt-1 text-sm text-red-500">{errors.gender}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary-hover active:bg-primary-active text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg"
        >
          Далее →
        </button>
      </form>
    </Layout>
  );
};
