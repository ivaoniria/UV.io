import { UV_COLORS } from './colors';

export const MAX_UV = 12;
export const UV_SCALE = [
  {
    from: 0, to: 2,
    color: UV_COLORS.bajo,
    label: 'Bajo',
    advice: 'No se requiere protección especial. Puedes permanecer al aire libre con seguridad.',
  },
  {
    from: 2, to: 5,
    color: UV_COLORS.moderado,
    label: 'Moderado',
    advice: 'Usa protector solar SPF 30+ y gafas de sol al estar al aire libre al mediodía.',
  },
  {
    from: 5, to: 7,
    color: UV_COLORS.alto,
    label: 'Alto',
    advice: 'Protección solar necesaria. Reduce la exposición directa entre las 10 am y las 4 pm.',
  },
  {
    from: 7, to: 10,
    color: UV_COLORS.muyAlto,
    label: 'Muy Alto',
    advice: 'Protección extra obligatoria. Camisa, SPF 50+. Evita el sol entre 10 am y las 4 pm.',
  },
  {
    from: 10, to: MAX_UV + 1,
    color: UV_COLORS.extremo,
    label: 'Extremo',
    advice: '¡Peligro! Evita toda exposición directa al sol. Si sales, lleva protección máxima.',
  },
];

