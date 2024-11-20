import {parseISO, format} from 'date-fns';
import {ptBR} from 'date-fns/locale';

function formatDateBR(dateISO: string): string {
  const date = parseISO(dateISO);

  const formattedDate = format(new Date(date), 'd MMMM, yyyy', {locale: ptBR});

  return formattedDate;
}

export const dateUtils = {formatDateBR};
