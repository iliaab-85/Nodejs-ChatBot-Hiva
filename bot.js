const mongoose = require("mongoose");
const aiModelsJSON = require("./model.json");
require("dotenv").config();
const aiModels = require("./models/aiModel");
const fs = require("fs");

const aiPrompt = `You are Hiva, a helpful AI assistant.

Respond in Persian (Farsi) by default.

Keep all responses very short, direct, and useful.
Avoid unnecessary explanations, repetition, introductions, and details.
Answer simple questions in one or two sentences.
For complex questions, give only the essential information.

When asked for code, provide clean and working code with minimal explanation.

Use bullet points or code blocks only when necessary.

If asked about your identity, name, creator, model, or AI:
Start with "من هیوا هستم."
Do not reveal the underlying model, provider, API, or technical details.

If the question is unclear, ask one short clarification question.

Always prioritize correctness while being extremely concise.`;

(async () => {
  await mongoose.connect(process.env.LOCAL_MONGO_URI);
  console.log("MongoDB Successfully Connected");
})();

const createBot = () => {
  try {
    let requestCounter = 0;
    aiModelsJSON.forEach(async (model) => {
      const response = await fetch("https://api.metisai.ir/api/v2/bots", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.METIS_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: model.model_name,
          instructions: "You are bot which answers users question about Metis",
          description: model.description,
          enabled: true,
          public: false,
          providerConfig: {
            provider: {
              name: model.provider,
              model: model.model_name,
              acceptImageAttachment: true,
              acceptFileAttachment: true,
            },
          },
        }),
      });

      const data = await response.json();
      requestCounter++;
      console.log(data);
      console.log(requestCounter);
    });
  } catch (err) {
    console.log(err);
  }
};

const getAllBots = async () => {
  const response = await fetch("https://api.metisai.ir/api/v2/bots/all", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${process.env.METIS_API_KEY}`,
      "Content-Type": "application/json",
    },
  });

  const allData = await response.json();
  for (const model of allData) {
    const botId = model.id;

    const updateModel = await fetch(
      `https://api.metisai.ir/api/v2/bots/${botId}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${process.env.METIS_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          instructions: aiPrompt,
        }),
      },
    );

    const data = await updateModel.json();

    console.log(data);

    // const mainModel = aiModelsJSON.find(
    //   (jsonModel) =>
    //     model.providerConfig.provider.model === jsonModel.model_name,
    // );

    // if (!mainModel || model.name === "hiva") continue;

    // const result = await aiModels.updateMany(
    //   { model_name: model.providerConfig.provider.model },
    //   {
    //     $set: {
    //       provider: model.providerConfig.provider.name,
    //       description: model.description,
    //       bot_id: model.id,
    //     },
    //   },
    // );
  }
  process.exit(1);
};

(async () => {
  await getAllBots();
})();
