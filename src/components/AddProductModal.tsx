import { useState } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

interface AddProductModalProps {
  onClose: () => void;
}

interface FormData {
  title: string;
  price: string;
  brand: string;
  sku: string;
}

interface FormErrors {
  title?: string;
  price?: string;
  brand?: string;
  sku?: string;
}

export function AddProductModal({ onClose }: AddProductModalProps) {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    price: '',
    brand: '',
    sku: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Поле обязательно для заполнения';
    if (!formData.price.trim()) {
      newErrors.price = 'Поле обязательно для заполнения';
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Введите корректную цену';
    }
    if (!formData.brand.trim()) newErrors.brand = 'Поле обязательно для заполнения';
    if (!formData.sku.trim()) newErrors.sku = 'Поле обязательно для заполнения';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      toast.success('Товар успешно добавлен!');
      onClose();
    }
  };

  const handleChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-[16px] w-[480px] shadow-[0px_24px_48px_0px_rgba(0,0,0,0.12)]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e2e2e2]">
          <h3 className="font-cairo font-bold text-[20px] text-[#333]">Добавить товар</h3>
          <button
            onClick={onClose}
            className="text-[#b2b3b9] hover:text-[#333] transition-colors"
            aria-label="Закрыть"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <FormField
            label="Наименование"
            value={formData.title}
            onChange={handleChange('title')}
            error={errors.title}
            placeholder="Введите наименование товара"
          />
          <FormField
            label="Цена"
            value={formData.price}
            onChange={handleChange('price')}
            error={errors.price}
            placeholder="Введите цену"
            type="number"
            min="0"
            step="0.01"
          />
          <FormField
            label="Вендор"
            value={formData.brand}
            onChange={handleChange('brand')}
            error={errors.brand}
            placeholder="Введите вендора"
          />
          <FormField
            label="Артикул"
            value={formData.sku}
            onChange={handleChange('sku')}
            error={errors.sku}
            placeholder="Введите артикул"
          />

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-[8px] border border-[#ececeb] font-cairo font-semibold text-[16px] text-[#333] hover:bg-gray-50 transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-[8px] bg-[#242edb] font-cairo font-semibold text-[16px] text-white hover:bg-[#1e27c0] transition-colors"
            >
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder: string;
  type?: string;
  min?: string;
  step?: string;
}

function FormField({ label, value, onChange, error, placeholder, type = 'text', min, step }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-inter font-medium text-[14px] text-[#555]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        step={step}
        className={`border rounded-[8px] px-4 py-3 font-inter text-[16px] text-[#333] outline-none transition-colors placeholder:text-[#c0c0c0] ${
          error
            ? 'border-red-400 focus:border-red-500'
            : 'border-[#ededed] focus:border-[#242edb]'
        }`}
      />
      {error && <p className="text-red-500 text-sm font-inter">{error}</p>}
    </div>
  );
}
