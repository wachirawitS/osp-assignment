
interface IBatch {
  batch_id: string;
  qty: number;
  exp_date: string;
}

interface IAllocation {
  batch_id: string;
  allocated_qty: number;
}

function inventoryAllocation(orderQty: number, batches: IBatch[]): IAllocation[] {
  if (batches.reduce((s, b) => s + b.qty, 0) < orderQty) {
    throw new Error('Insufficient inventory to fulfill the order');
  }

  let rem = orderQty;
  return batches
    .map(b => ({ ...b, ts: Date.parse(b.exp_date) }))
    .sort((a, b) => a.ts - b.ts)
    .reduce<IAllocation[]>((acc, { batch_id, qty }) => {
      if (rem <= 0) return acc;
      const allocated_qty = Math.min(qty, rem);
      rem -= allocated_qty;
      acc.push({ batch_id, allocated_qty });
      return acc;
    }, []);
}

function main(): void {
  const orderQty = 25;
  const batches: IBatch[] = [
    { batch_id: 'B001', qty: 10, exp_date: '2026-12-01' },
    { batch_id: 'B002', qty: 20, exp_date: '2026-06-01' },
    { batch_id: 'B003', qty: 15, exp_date: '2026-09-01' },
  ];
  const allocatedBatches = inventoryAllocation(orderQty, batches);
  console.log('Allocated Batches:', allocatedBatches);
}

main();
