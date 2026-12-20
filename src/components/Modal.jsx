import React, { useId } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ORDER_URL } from '../restaurant';

export default function Modal({ open, onClose, image, title, variant }) {
  const titleId = useId();

  return (
    <Dialog open={open} onClose={onClose} aria-labelledby={titleId} fullWidth maxWidth="sm"
      PaperProps={variant === 'menu' ? { className: 'street-menu-dialog' } : undefined}>
      <DialogTitle id={titleId}>{title}</DialogTitle>
      <DialogContent>
        <img src={image} alt="" style={{ display: 'block', width: '100%', maxHeight: '42vh', objectFit: 'cover', borderRadius: 4 }} />
        <p style={{ marginTop: '1rem' }}>
          Sample dish from a portfolio concept. For ingredient and allergen information, check with the restaurant.
        </p>
      </DialogContent>
      <DialogActions sx={{ flexWrap: 'wrap' }}>
        <Button onClick={onClose}>Close</Button>
        <Button className="street-menu-dialog__order" href={ORDER_URL} variant="contained">View current menu on Wolt</Button>
      </DialogActions>
    </Dialog>
  );
}
