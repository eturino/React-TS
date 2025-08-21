import { useState } from "react";
import { TransferForm, FormData } from "./features/transfer/TransferForm";

export default function App() {
  // THIS IS AN EXAMPLE TO CHECK THAT THE SETUP IS WORKING
  // REPLACE THIS WITH YOUR IMPLEMENTATION

  const [items, setItems] = useState<FormData[]>([])

  console.log(items);
  return (
    <div>
      
      <TransferForm onSubmit={item => setItems(prev => [...prev, item])} />
      {/* List */}
      
    </div>
  );
}

