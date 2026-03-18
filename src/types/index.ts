import { IconType } from "react-icons";

export interface TipBox {
  icon: string;
  text: string;
}

export interface TableRow {
  cells: string[];
}

export interface ContentBlock {
  type: 'para' | 'bullet' | 'numbered' | 'heading3' | 'tip' | 'table' | 'spacer';
  text?: string;
  bold?: boolean;
  icon?: string;
  level?: number;
  headers?: string[];
  rows?: string[][];
}

export interface Question {
  id: number;
  question: string;
  blocks: ContentBlock[];
}

export interface Section {
  id: number;
  title: string;
  icon: IconType;
  color: string;
  questions: Question[];
}

export interface AssignmentData {
  title: string;
  subtitle: string;
  sections: Section[];
}
