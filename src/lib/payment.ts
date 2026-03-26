type CheckoutPayload = {
  productId: string;
  userId?: string;
};

export const createCheckoutSession = async ({ productId }: CheckoutPayload) => {
  return {
    provider: process.env.PG_PROVIDER ?? "mock",
    checkoutUrl: `/checkout/mock?productId=${productId}`,
  };
};
