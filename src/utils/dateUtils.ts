import {parseISO, format, parse} from 'date-fns';
import {ptBR} from 'date-fns/locale';

function formatDateBR(dateISO: string): string {
  const date = parseISO(dateISO);

  const formattedDate = format(new Date(date), 'd MMMM, yyyy', {locale: ptBR});

  return formattedDate;
}

export function formatDate(dateString: string): string {
  const parsedDate = parse(dateString, 'dd/MM/yyyy', new Date(), {
    locale: ptBR,
  });

  return format(parsedDate, "yyyy-MM-dd'T'HH:mm:ss", {locale: ptBR});
}

export function maskDate(value: string): string {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{4})(\d)/, '$1');
}

export const dateUtils = {formatDateBR, formatDate, maskDate};
