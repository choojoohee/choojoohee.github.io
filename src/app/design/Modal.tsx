'use client';

import { ReactNode } from 'react';
import { Dialog } from '@/components/ui/dialog';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  return (
    <Dialog open={isOpen} onClose={onClose} title={title} maxWidth="md">
      {children}
    </Dialog>
  );
}
