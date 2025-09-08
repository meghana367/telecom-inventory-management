import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Stack,
} from "@mui/material";
import { useForm } from "react-hook-form";

export default function StockDialog({ open, onClose, onSave, product, type }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { qty: 1 },
  });

  React.useEffect(() => {
    reset({ qty: 1 });
  }, [open, reset]);

  const onSubmit = (data) => {
    const qty = Number(data.qty);
    if (qty > 0) {
      onSave(product.id, type, qty);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{type === "in" ? "Stock In" : "Stock Out"}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography>
            {type === "in"
              ? `Add stock to ${product?.name}`
              : `Remove stock from ${product?.name}`}
          </Typography>
          <TextField
            type="number"
            label="Quantity"
            {...register("qty", { valueAsNumber: true })}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit(onSubmit)}>
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
}
