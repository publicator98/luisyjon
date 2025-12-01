// Types for Notion API responses
export interface NotionDatabase {
  object: 'list';
  results: NotionPage[];
  next_cursor: string | null;
  has_more: boolean;
}

export interface NotionPage {
  object: 'page';
  id: string;
  created_time: string;
  last_edited_time: string;
  properties: Record<string, any>;
}

export interface NotionProperty {
  id: string;
  type: string;
  [key: string]: any;
}

