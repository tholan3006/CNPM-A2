'use client';

import React, { useEffect, useState } from 'react';

interface QuantityInputProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (nextValue: number) => void;
  className?: string;
  ariaLabel?: string;
}

/**
 * Ô nhập số lượng cho phép gõ trực tiếp từ bàn phím, dùng phím mũi tên lên/xuống,
 * tự động giới hạn trong khoảng [min, max] và khôi phục giá trị hợp lệ khi blur.
 */
export const QuantityInput: React.FC<QuantityInputProps> = ({
  value,
  min = 1,
  max,
  onChange,
  className = 'w-10 text-center text-xs font-semibold text-stone-900 bg-transparent focus:outline-none focus:ring-1 focus:ring-[#5D3A1A] rounded',
  ariaLabel = 'Số lượng',
}) => {
  const [draft, setDraft] = useState<string>(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const clamp = (n: number) => {
    const lower = Math.max(min, n);
    return typeof max === 'number' && max >= min ? Math.min(max, lower) : lower;
  };

  const commitDraft = (raw: string) => {
    const parsed = parseInt(raw, 10);
    const next = Number.isNaN(parsed) ? min : clamp(parsed);
    setDraft(String(next));
    if (next !== value) {
      onChange(next);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '');
    setDraft(digits);
    if (digits !== '') {
      const parsed = parseInt(digits, 10);
      if (!Number.isNaN(parsed) && parsed >= min) {
        const clamped = clamp(parsed);
        onChange(clamped);
        if (clamped !== parsed) {
          setDraft(String(clamped));
        }
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      onChange(clamp(value + 1));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      onChange(clamp(value - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      commitDraft(draft);
      e.currentTarget.blur();
    }
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      aria-label={ariaLabel}
      value={draft}
      onChange={handleChange}
      onBlur={() => commitDraft(draft)}
      onKeyDown={handleKeyDown}
      onFocus={(e) => e.currentTarget.select()}
      onClick={(e) => e.stopPropagation()}
      className={className}
    />
  );
};
