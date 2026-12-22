export interface Page<T> {
  data: T[];
  meta: { total: number; page: number; totalPages: number; pageSize: number };
}
