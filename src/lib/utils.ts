import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getCityInfoFromPath = (path: string) => {
  const normalizedPath = path.toLowerCase();

  if (normalizedPath.includes('sao-jose')) {
    return {
      name: 'São José',
      slug: 'sao-jose',
    };
  }

  // Para a página home, retorna Grande Florianópolis
  if (normalizedPath === '/' || normalizedPath === '') {
    return {
      name: 'Grande Florianópolis',
      slug: 'grande-florianopolis',
    };
  }

  // Para outras páginas que não são São José, retorna Palhoça (páginas específicas de Palhoça)
  return {
    name: 'Palhoça',
    slug: 'palhoca',
  };
};