import { Select } from "../../components/Select";
import { CurrencyInput } from "./CurrencyInput";
import { Button } from "../../components/Button";
import { useState } from "react";
import { css, MenuItem } from "@mui/material";

export interface FormData {
  amount: number;
  purpose: "freelance" | "pension" | "other";
}

interface Props {
  onSubmit: (data: FormData) => void;
}

export const TransferForm = ({ onSubmit }: Props) => {
  const [amount, setAmount] = useState(0);
  const [purpose, setPurpose] = useState<FormData["purpose"]>();

  const handleSubmit = () => {
    if (!purpose) return;

    onSubmit({
      amount,
      purpose,
    });
  };

  return (
    <div className="formContainer">
      <CurrencyInput value={amount} onChange={setAmount} />
      <Select
        value={purpose}
        onChange={(e) => setPurpose(e.target.value as FormData["purpose"])}
      >
        <MenuItem value={"freelance"}>Freelance payment (IT services)</MenuItem>
        <MenuItem value={"pension"}>Pension Transactions</MenuItem>
        <MenuItem value={"other"}>Other</MenuItem>
      </Select>
      <div>
        <Button>Back</Button>
        <Button onClick={handleSubmit}>Add Item</Button>
      </div>
    </div>
  );
};
