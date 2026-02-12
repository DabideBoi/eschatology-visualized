export const colors = {
  // Greens - used for PROs and positive elements
  olive: '#556B2F',
  oliveLight: '#6B8E23',
  forest: '#228B22',
  
  // Reds - used for CONs and negative elements
  darkRed: '#8B0000',
  brightRed: '#B22222',
  coral: '#E57373',
  
  // Blues - used for timeline segments
  blue: '#4169E1',
  darkBlue: '#00008B',
  
  // Teals - used for timeline segments
  teal: '#00BCD4',
  cyan: '#00CED1',
  
  // Purple - accent color
  purple: '#6B3FA0',
  
  // Background
  sepia: '#D4B896',
  sepiaLight: '#E8D4B8',
  
  // Text
  textDark: '#1a1a1a',
  textMuted: '#666666',
} as const;

export type ColorKey = keyof typeof colors;
