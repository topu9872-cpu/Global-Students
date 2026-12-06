export interface PdfAttachment {
  fileName: string;
  category: string;
  size: string;
  pages: string;
}

export interface SharedQuestionCard {
  title: string;
  subtitle: string;
  sourceGroup: string;
  repliesCount: number;
}

export interface ChatMessage {
  id: string;
  sender: 'them' | 'me';
  senderName: string;
  avatar?: string;
  timestamp: string;
  text?: string;
  attachment?: PdfAttachment;
  sharedQuestion?: SharedQuestionCard;
  isRead?: boolean;
  isNew?: boolean;
}