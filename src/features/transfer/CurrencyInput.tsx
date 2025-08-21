interface Props {
  value: number;
  onChange: (value: number) => void;
}

export const CurrencyInput = ({ value, onChange }: Props) => {
  return (
    <div className="currencyInputContainer">
      <div className="currencyName">NGN</div>
      <input
        className="currencyInput"
        id="amount"
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
};
