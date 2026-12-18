module.exports = async (baseUrl, product_id, purchase_token) => {
  try {
    const request = await fetch(
      `${baseUrl}/validate/${process.env.PACKAGE_NAME}/inapp/${product_id}/purchases/${purchase_token}/`,
      {
        headers: {
          "CAFEBAZAAR-PISHKHAN-API-SECRET":
            process.env.CAFEBAZAAR_PISHKHAN_API_SECRET,
        },
      },
    );
    return {
      validPurchaseResponse: await request.json(),
      validPurchaseStatus: request.status,
    };
  } catch (err) {
    return err;
  }
};
