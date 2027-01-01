import type { ComponentType } from 'react';
import PlanilhaOuSistema from './PlanilhaOuSistema';

/** Liga o endereço (slug) de cada artigo ao seu texto. */
export const bodies: Record<string, ComponentType> = {
  'planilha-ou-sistema': PlanilhaOuSistema,
};
