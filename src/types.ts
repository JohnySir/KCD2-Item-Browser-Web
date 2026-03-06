export interface Item {
  name: string;
  uuid: string;
  category: string;
  source_file?: string;
  [key: string]: any; // Allow for dynamic stats
}
