import React, { useState, useEffect, useRef, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
import { Layout } from "../components/Layout";
import { Loader } from "../components/Loader";
import { useFormStore } from "../store/useFormStore";
import { ValidationErrors } from "../store/types";
import { validateStep2, hasErrors } from "../utils/validation";
import { fetchCategories } from "../utils/api";

/**
 * Интеграция с DummyJSON API для получения категорий
 * Почему кэширование в Zustand?
 * - Данные категорий статичны
 * - Избегаем повторных запросов к API
 * - Улучшает производительность
 * - Работает offline после первой загрузки
 */
export const Step2WorkAddress: React.FC = () => {
  const navigate = useNavigate();
  const hasFetched = useRef(false);

  const { workData, setWorkData, categories, setCategories } = useFormStore();

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    const loadCategories = async () => {
      if (categories.length > 0 || hasFetched.current) {
        return;
      }
      // хак для react stric mode
      hasFetched.current = true;
      setLoading(true);
      setApiError(null);

      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
        setApiError(
          "Не удалось загрузить категории. Попробуйте обновить страницу."
        );
        hasFetched.current = false;
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, [categories.length, setCategories]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setWorkData({ [name]: value });

    if (errors[name as keyof ValidationErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateStep2(workData);

    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      setTouched({
        workplace: true,
        address: true,
      });
      return;
    }

    navigate("/step-3");
  };

  const showError = (field: keyof ValidationErrors) =>
    touched[field] && errors[field];

  return (
    <Layout
      currentStep={2}
      title="Адрес и место работы"
      subtitle="Укажите место работы и адрес проживания"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="workplace"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Место работы <span className="text-red-500">*</span>
          </label>

          {loading ? (
            <div className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg">
              <Loader text="Загрузка категорий..." />
            </div>
          ) : apiError ? (
            <div className="w-full px-4 py-3 border-2 border-red-300 bg-red-50 rounded-lg text-red-700 text-sm">
              {apiError}
            </div>
          ) : (
            <>
              <select
                id="workplace"
                name="workplace"
                value={workData.workplace}
                onChange={handleChange}
                onBlur={() => handleBlur("workplace")}
                disabled={loading}
                className={clsx(
                  "w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer disabled:bg-gray-100 disabled:cursor-not-allowed",
                  {
                    "border-red-500 focus:border-red-500":
                      showError("workplace"),
                    "border-gray-300 focus:border-primary":
                      !showError("workplace"),
                  }
                )}
              >
                <option value="">Выберите категорию</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {showError("workplace") && (
                <p className="mt-1 text-sm text-red-500">{errors.workplace}</p>
              )}
            </>
          )}
        </div>

        <div>
          <label
            htmlFor="address"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Адрес проживания <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={workData.address}
            onChange={handleChange}
            onBlur={() => handleBlur("address")}
            placeholder="ул. Пушкина, д. 10, кв. 5"
            className={clsx(
              "w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
              {
                "border-red-500 focus:border-red-500": showError("address"),
                "border-gray-300 focus:border-primary": !showError("address"),
              }
            )}
          />
          {showError("address") && (
            <p className="mt-1 text-sm text-red-500">{errors.address}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Укажите полный адрес проживания
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate("/step-1")}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-all duration-200"
          >
            ← Назад
          </button>
          <button
            type="submit"
            disabled={loading || !!apiError}
            className="flex-1 bg-primary hover:bg-primary-hover active:bg-primary-active text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
          >
            Далее →
          </button>
        </div>
      </form>
    </Layout>
  );
};
