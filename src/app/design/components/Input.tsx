'use client';

import {
  InputHTMLAttributes,
  ReactNode,
  useCallback,
  useId,
  useState,
  useRef,
  type ChangeEvent,
} from 'react';

import { cn } from '@/lib/utils';









// 필드-------------------------------------


export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode;
  tone?: InputTone;
  floatingLabel?: string;
  startAddon?: ReactNode;
  endAddon?: ReactNode;
  hidePasswordToggle?: boolean;
  requirements?: ValidationItem[];
  requirementsShowInvalid?: boolean;
  helperText?: ReactNode;
  helperTextBullet?: boolean;
  error?: string;
  wrapperClassName?: string;
}
export type InputTone = 'default' | 'done';


function fieldShellClass(
  tone: InputTone,
  hasError: boolean,
  hasFloat: boolean,
  disabled?: boolean,
): string {
  const h = hasFloat ? 'min-h-14' : 'min-h-12';
  const base = cn(
    'relative flex w-full items-center rounded-lg border px-3 transition-[color,box-shadow,border-color,background-color]',
    h,
    disabled && 'cursor-not-allowed opacity-40',
  );
  if (hasError) {
    return cn(
      base,
      'border-[var(--warning)] bg-[var(--bg600)] focus-within:border-[var(--warning)] focus-within:ring-1 focus-within:ring-[var(--warning)]',
    );
  }
  if (tone === 'done') {
    return cn(
      base,
      'border-transparent bg-[var(--primary200)] focus-within:border-[var(--primary)] focus-within:ring-1 focus-within:ring-[var(--primary)]',
    );
  }
  return cn(
    base,
    'border-[var(--bg500)] bg-[var(--bg600)] focus-within:border-[var(--primary)] focus-within:ring-1 focus-within:ring-[var(--primary)]',
  );
}

function inputTextClass(tone: InputTone, hasFloat: boolean) {
  return cn(
    'peer z-[2] min-w-0 flex-1 basis-0 bg-transparent text-[15px] leading-normal outline-none',
    hasFloat ? 'placeholder:text-transparent pt-[22px] pb-2.5' : 'py-2.5 placeholder:text-[var(--bg400)]',
    tone === 'done' ? 'text-[var(--bg1000)]' : 'text-[var(--wh90)]',
  );
}

// Input-------------------------------------


export default function Input({
  label,
  tone = 'default',
  floatingLabel,
  startAddon,
  endAddon,
  hidePasswordToggle = false,
  requirements,
  requirementsShowInvalid,
  helperText,
  helperTextBullet = true,
  error,
  wrapperClassName = '',
  className = '',
  type: typeProp = 'text',
  disabled,
  id: idProp,
  value,
  ...props
}: InputProps) {
  const uid = useId();
  const id = idProp ?? `input-${uid}`;
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = typeProp === 'password';
  const effectiveType = isPassword && showPassword ? 'text' : typeProp;

  const togglePassword = useCallback(() => {
    if (!disabled) setShowPassword((v) => !v);
  }, [disabled]);

  const showToggle = isPassword && !hidePasswordToggle;

  const hasFloat = Boolean(floatingLabel);
  const hasStart = startAddon != null;
  const inputPad = cn((showToggle || endAddon) && 'pr-1');

  const fieldValueStr =
    value === undefined || value === null
      ? ''
      : Array.isArray(value)
        ? value.join('')
        : String(value);
  const autoRequirementsInvalid =
    fieldValueStr.length > 0 && (requirements?.some((r) => !r.met) ?? false);
  const validationShowInvalidResolved =
    requirementsShowInvalid !== undefined ? requirementsShowInvalid : autoRequirementsInvalid;

  const labelTone = tone === 'done' ? 'done' : 'default';

  const labelEl =
    label != null ? (
      typeof label === 'string' ? (
        <label
          htmlFor={id}
          className="mb-2 block text-[14px] font-normal leading-snug"
          style={{ color: 'var(--bg100)' }}
        >
          {label}
        </label>
      ) : (
        <div className="mb-2 text-[14px] font-normal leading-snug" style={{ color: 'var(--bg100)' }}>
          {label}
        </div>
      )
    ) : null;

  return (
    <div className={cn('flex w-full flex-col', wrapperClassName)}>
      {labelEl}

      <div className={fieldShellClass(tone, Boolean(error), hasFloat, disabled)}>
        {hasStart && (
          <div className="flex shrink-0 items-center gap-1.5 pr-1">{startAddon}</div>
        )}

        <input
          id={id}
          type={effectiveType}
          disabled={disabled}
          placeholder={hasFloat ? ' ' : undefined}
          className={cn(inputTextClass(tone, hasFloat), inputPad, className)}
          {...(value !== undefined ? { value } : {})}
          {...props}
          data-input-tone={tone}
        />

        {hasFloat && (
          <label
            htmlFor={id}
            className={cn(
              'pointer-events-none absolute z-[1] text-[15px] font-normal transition-all duration-200 ease-out',
              hasStart ? 'left-14' : 'left-3',
              labelTone === 'done' ? 'text-[var(--bg400)]' : 'text-[var(--bg300)]',
              'peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[15px]',
              'peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:leading-tight peer-focus:text-[var(--primary)]',
              'peer-[&:not(:placeholder-shown)]:top-2.5 peer-[&:not(:placeholder-shown)]:translate-y-0 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:leading-tight',
              labelTone === 'done'
                ? 'peer-[&:not(:placeholder-shown)]:text-[var(--bg800)]'
                : 'peer-[&:not(:placeholder-shown)]:text-[var(--bg300)]',
            )}
          >
            {floatingLabel}
          </label>
        )}

        {showToggle && (
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            onClick={togglePassword}
            className="flex shrink-0 items-center justify-center rounded-md p-1.5 transition-opacity hover:opacity-90"
            style={{ color: 'var(--bg200)' }}
            aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
          >
            <span
              className="material-symbols-outlined text-[22px] leading-none"
              style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}
            >
              {showPassword ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        )}

        {endAddon != null && (
          <div className="flex shrink-0 items-center gap-1.5 pl-1">{endAddon}</div>
        )}
      </div>

      {requirements && requirements.length > 0 && (
        <Validation items={requirements} showInvalid={validationShowInvalidResolved} />
      )}

      {helperText != null && !error && (
        <InputHelperText bullet={helperTextBullet}>{helperText}</InputHelperText>
      )}

      {error && (
        <p
          className="mt-3 text-[13px] leading-[1.45]"
          style={{ color: 'var(--warning)' }}
        >
          {error}
        </p>
      )}
    </div>
  );
}


// FileUpload-------------------------------------

const shellBase =
  'relative flex w-full min-h-12 items-center gap-2 rounded-lg border px-3 transition-[color,box-shadow,border-color,background-color]';

const shellEmpty =
  'cursor-pointer border-[var(--bg500)] bg-[var(--bg600)] focus-within:border-[var(--primary)] focus-within:ring-1 focus-within:ring-[var(--primary)]';

const shellFilled =
  'border-transparent bg-[var(--primary200)]';

export interface InputFileUploadProps {
  accept?: string;
  placeholder?: string;
  value: File | null;
  onChange: (file: File | null) => void;
  disabled?: boolean;
  className?: string;
  id?: string;
}

function InputFileUpload({
  accept,
  placeholder = '단체 개설 파일 업로드',
  value,
  onChange,
  disabled,
  className,
  id: idProp,
}: InputFileUploadProps) {
  const uid = useId();
  const id = idProp ?? `file-upload-${uid}`;
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const f = e.target.files?.[0] ?? null;
    onChange(f);
  };

  const clear = () => {
    onChange(null);

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  if (value) {
    return (
      <div
        className={cn(
          shellBase,
          shellFilled,
          disabled &&
            'cursor-not-allowed opacity-40',
          className,
        )}
      >
        <span
          className="min-w-0 flex-1 truncate text-[15px] font-normal"
          style={{
            color: 'var(--primary700)',
          }}
        >
          {value.name}
        </span>

        <button
          type="button"
          disabled={disabled}
          onClick={clear}
          className="flex shrink-0 items-center justify-center rounded-full p-0.5 transition-opacity hover:opacity-85 disabled:pointer-events-none"
          aria-label="파일 제거"
        >
          <span
            className="material-symbols-outlined text-[26px] leading-none"
            style={{
              color: 'var(--primary)',
              fontVariationSettings:
                "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24",
            }}
          >
            cancel
          </span>
        </button>
      </div>
    );
  }

  return (
    <label
      htmlFor={id}
      className={cn(
        shellBase,
        shellEmpty,
        disabled &&
          'cursor-not-allowed opacity-40',
        className,
      )}
    >
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        disabled={disabled}
        className="sr-only"
        onChange={handleFile}
      />

      <span
        className="min-w-0 flex-1 truncate text-left text-[15px] font-normal"
        style={{ color: 'var(--bg300)' }}
      >
        {placeholder}
      </span>

      <span
        className="material-symbols-outlined shrink-0 text-[22px] leading-none"
        style={{
          color: 'var(--bg200)',
          fontVariationSettings:
            "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
        }}
      >
        attach_file
      </span>
    </label>
  );
}

// Validation-------------------------------------

type ValidationItem = {
  id: string;
  label: string;
  met: boolean;
};

export type InputRequirement = ValidationItem;


function Validation({
  items,
  className,
  showInvalid = false,
}: {
  items: ValidationItem[];
  className?: string;
  /** true: 미충족 조건 invalid(경고). false: 미충족은 default(bg300). */
  showInvalid?: boolean;
}) {
  if (!items.length) return null;

  return (
    <ul
      className={cn(
        'mt-3 flex flex-row flex-nowrap items-center gap-4 overflow-x-auto scrollbar-custom',
        className,
      )}
      aria-label="입력 조건"
    >
      {items.map((item) => {
        const valid = item.met;
        const invalid = showInvalid && !item.met;
        const checkColor = valid ? 'var(--wh100)' : invalid ? 'var(--warning)' : 'var(--bg300)';
        const labelColor = valid ? 'var(--wh100)' : invalid ? 'var(--warning)' : 'var(--bg300)';

        return (
          <li key={item.id} className="flex shrink-0 items-center gap-1.5">
            <span
              className="shrink-0 select-none text-[13px] font-semibold leading-none"
              style={{ color: checkColor }}
              aria-hidden
            >
              ✓
            </span>

            <span
              className="min-w-0 text-[13px] leading-[1.45] tracking-[-0.01em]"
              style={{ color: labelColor }}
            >
              {item.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}



// HelperText-------------------------------------

function InputHelperText({
  children,
  className,
  bullet = true,
}: {
  children: ReactNode;
  className?: string;
  bullet?: boolean;
}) {
  return (
    <p
      className={cn(
        'mt-3 flex gap-2 text-[13px] leading-[1.45] tracking-[-0.01em]',
        className,
      )}
    >
      {bullet && (
        <span
          className="shrink-0 select-none"
          style={{ color: 'var(--bg400)' }}
          aria-hidden
        >
          •
        </span>
      )}

      <span
        className="min-w-0"
        style={{ color: 'var(--bg200)' }}
      >
        {children}
      </span>
    </p>
  );
}




export { InputHelperText, Validation };
export type { ValidationItem };
export { InputFileUpload };
