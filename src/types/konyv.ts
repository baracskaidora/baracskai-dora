// Egy kölcsönzött könyv adatai
export interface Konyv {
  id: number
  cim: string
  szerzo: string
  hatarido: string // visszahozási határidő (ÉÉÉÉ-HH-NN)
}
