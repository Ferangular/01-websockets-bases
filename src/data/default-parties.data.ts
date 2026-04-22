
import { generateUuid } from '../utils/generate-uuid';
import type {PoliticalParty} from "../types/politicalParty.ts";

const defaultParties = [
  {
    name: 'Partido Verde',
    color: 'rgba(40, 167, 69, 0.2)',
    borderColor: 'rgb(40, 167, 69)',
    votes: 50,
  },
  {
    name: 'Partido Amarillo',
    color: 'rgba(255, 193, 7, 0.2)',
    borderColor: 'rgb(255, 193, 7)',
    votes: 23,
  },
  {
    name: 'Partido Naranja',
    color: 'rgba(255, 152, 0, 0.2)',
    borderColor: 'rgb(255, 152, 0)',
    votes: 15,
  },
  {
    name: 'Partido Rojo',
    color: 'rgba(220, 53, 69, 0.2)',
    borderColor: 'rgb(220, 53, 69)',
    votes: 42,
  },  {
    name: 'Partido Azul',
    color: 'rgba(0, 123, 255, 0.2)',
    borderColor: 'rgb(0, 123, 255)',
    votes: 5,
  },
];

export const createDefaultParties = (): PoliticalParty[] => {
  return defaultParties.map((party) => ({
    ...party,
    id: generateUuid(),
  }));
};
