import { WaffoPancake, BillingPeriod, TaxCategory } from "@waffo/pancake-ts";
import "dotenv/config";

async function main() {
  const merchantId = process.env.WAFFO_MERCHANT_ID;
  const privateKey = process.env.WAFFO_PRIVATE_KEY;
  const storeId = process.env.WAFFO_STORE_ID;

  if (!merchantId || !privateKey) {
    console.error("Set WAFFO_MERCHANT_ID and WAFFO_PRIVATE_KEY in .env.local");
    process.exit(1);
  }
  if (!storeId) {
    console.error("Set WAFFO_STORE_ID in .env.local");
    process.exit(1);
  }

  const client = new WaffoPancake({ merchantId, privateKey });

  console.log("Verifying store...");
  const storeResult = await client.graphql.query<{
    store: { id: string; name: string; status: string } | null;
  }>({
    query: `query ($id: String!) { store(id: $id) { id name status } }`,
    variables: { id: storeId },
  });

  if (!storeResult.data?.store) {
    console.error(`Store ${storeId} not found. Check your Store ID.`);
    process.exit(1);
  }
  console.log(`Store: ${storeResult.data.store.name} (${storeResult.data.store.status})`);

  console.log("\nCreating subscription products...\n");

  const { product: monthly } = await client.subscriptionProducts.create({
    storeId,
    name: "Pro Monthly",
    billingPeriod: BillingPeriod.Monthly,
    prices: { USD: { amount: "9.99", taxCategory: TaxCategory.SaaS } },
  });
  console.log(`Monthly: ${monthly.id}`);

  const { product: yearly } = await client.subscriptionProducts.create({
    storeId,
    name: "Pro Yearly",
    billingPeriod: BillingPeriod.Yearly,
    prices: { USD: { amount: "99.00", taxCategory: TaxCategory.SaaS } },
  });
  console.log(`Yearly:  ${yearly.id}`);

  const { group } = await client.subscriptionProductGroups.create({
    storeId,
    name: "Pro Plans",
    rules: { sharedTrial: true, selfServicePlanChange: true },
    productIds: [monthly.id, yearly.id],
  });
  console.log(`Group:   ${group.id}`);

  await client.subscriptionProductGroups.publish({ id: group.id });
  console.log("\nProduct group published.");

  console.log("\n--- Update .env.local with these IDs ---");
  console.log(`WAFFO_PRODUCT_MONTHLY=${monthly.id}`);
  console.log(`WAFFO_PRODUCT_YEARLY=${yearly.id}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
