/** Example only. Change these inputs when Louis sends new figures. */
export const furnitureExample = {
  leadPrice: 15,
  low: {
    suppliers: 10,
    retainer: 2500,
    adBuyers: 2,
    adPrice: 250,
    leads: 200,
  },
  high: {
    suppliers: 20,
    retainer: 5000,
    adBuyers: 5,
    adPrice: 1000,
    leads: 400,
  },
};

export function formatRand(amount: number) {
  return `R${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

function side(input: {
  suppliers: number;
  retainer: number;
  adBuyers: number;
  adPrice: number;
  leads: number;
}) {
  const retainers = input.suppliers * input.retainer;
  const ads = input.adBuyers * input.adPrice;
  const leads = input.leads * furnitureExample.leadPrice;
  return { retainers, ads, leads, total: retainers + ads + leads };
}

export function furnitureExampleTotals() {
  return {
    low: side(furnitureExample.low),
    high: side(furnitureExample.high),
  };
}
