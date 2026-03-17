export type EventItem = {
  id: string;
  title: string;
  date: string;
  location: string;
  shortDescription: string;
};

export type EventsResponse = {
  data: EventItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type SearchParams = {
  search?: string;
  page?: string;
  dateFrom?: string;
  dateTo?: string;
};

export type EventDetail = {
  id: string;
  title: string;
  date: string;
  location: string;
  shortDescription: string;
  description: string;
};

export type RegistrationErrors = Partial<{
  fullName: string;
  email: string;
  phone: string;
}> & {
  general?: string;
};


