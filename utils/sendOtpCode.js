module.exports = async (phone, otpCode) => {
  try {
    const otpRequest = await fetch("https://api.sms.ir/v1/send/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.OTP_API_KEY,
      },
      body: JSON.stringify({
        mobile: phone,
        templateId: 633004,
        parameters: [{ name: "Code", value: otpCode }],
      }),
    });
    return otpRequest.json();
  } catch (err) {
    return { success: false, err };
  }
};
