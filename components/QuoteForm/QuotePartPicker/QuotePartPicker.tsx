'use client';

import './QuotePartPicker.css';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { groups } from '../../../lib/catalog';
import { customPartChoice } from '../quote-validation';

type Option = { value: string; label: string; group: string; searchText: string };
type QuotePartPickerProps = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

const other: Option = {
  value: customPartChoice, label: 'Other or not sure', group: '', searchText: '',
};

const options: Option[] = [...groups.flatMap(group => [
  { value: group.title, label: group.title, group: group.title, searchText: group.title },
  ...group.items.map(part => ({
    value: part.name,
    label: part.name,
    group: group.title,
    searchText: [part.name, part.alias, group.title].filter(Boolean).join(' '),
  })),
]), other];

const matchOptions = createFilterOptions<Option>({ stringify: option => option.searchText, trim: true });
const inputId = 'quote-partChoice';

export default function QuotePartPicker({ value, error, onChange, onBlur }: QuotePartPickerProps) {
  return (
    <div className="quote-field wide">
      <label htmlFor={inputId}>Part or category</label>
      <Autocomplete
        id={inputId}
        className="quote-part-picker"
        options={options}
        value={options.find(option => option.value === value) ?? null}
        onChange={(_, option) => onChange(option?.value ?? '')}
        onBlur={onBlur}
        openOnFocus
        getOptionKey={option => option.value}
        getOptionLabel={option => option.label}
        groupBy={option => option.group}
        filterOptions={(items, state) => state.inputValue.trim()
          ? [...matchOptions(items.filter(option => option !== other), state), other]
          : items}
        renderOption={({ key, ...props }, option) => (
          <li key={key} {...props}>
            {option.group === option.value ? 'Entire category: ' + option.label : option.label}
          </li>
        )}
        slotProps={{ popper: { className: 'quote-part-options' } }}
        renderInput={params => (
          <TextField
            {...params}
            error={Boolean(error)}
            fullWidth
            placeholder="Search for a part or category"
            required
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-describedby': error ? inputId + '-error' : undefined,
              },
            }}
          />
        )}
      />
      {error && <p className="quote-field-error" id={inputId + '-error'}>{error}</p>}
    </div>
  );
}
