import type { ComponentType } from 'react';
import PlanilhaOuSistema from './PlanilhaOuSistema';
import QuantoTempoLeva from './QuantoTempoLeva';
import DigitalizarProtocolo from './DigitalizarProtocolo';

/** Liga o endereço (slug) de cada artigo ao seu texto. */
export const bodies: Record<string, ComponentType> = {
  'planilha-ou-sistema': PlanilhaOuSistema,
  'quanto-tempo-leva-para-fazer-um-sistema': QuantoTempoLeva,
  'digitalizar-protocolo-prefeitura': DigitalizarProtocolo,
};
