module.exports = async (baseUrl, purchase_token) => {
  try {
    const request = await fetch(
      `${baseUrl}/consume/${process.env.PACKAGE_NAME}/purchases/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "CAFEBAZAAR-PISHKHAN-API-SECRET":
            process.env.CAFEBAZAAR_PISHKHAN_API_SECRET,
        },
        body: JSON.stringify({ token: purchase_token }),
      },
    );

    return {
      consumeResponse: await request.json(),
      consumeStatus: request.status,
    };
  } catch (err) {
    return err;
  }
};
