const sessionModel = require("../models/session");
const userModel = require("../models/user");
const aiModel = require("../models/aiModel");
const { Readable } = require("stream");
const path = require("node:path");

const baseUrl = "https://api.metisai.ir/api/v1/chat/session";

const API_KEY = process.env.METIS_API_KEY;

const requestHeaders = () => {
  return {
    Authorization: `Bearer ${API_KEY}`,
    "Content-Type": "application/json",
  };
};

exports.loadChatList = async (req, res, next) => {
  try {
    const request = await fetch(`${baseUrl}?userId=${req.user._id}`, {
      headers: requestHeaders(),
    });
    if (request.status === 200) {
      const sessions = await request.json();
      return res.json(sessions);
    }
    return next({ message: "request failed", statusCode: request.status });
  } catch (err) {
    console.log(err);
    return next(err);
  }
};

exports.getChatHistory = async (req, res, next) => {
  try {
    const { chatSessionId } = req.params;

    const request = await fetch(`${baseUrl}/${chatSessionId}`, {
      headers: requestHeaders(),
    });

    const aiMessages = await request.json();

    return res.status(request.status).json(aiMessages);
  } catch (err) {
    return next(err);
  }
};

exports.createNewChat = async (req, res, next) => {
  try {
    const { botId } = req.body;

    const mainAIModel = await aiModel.findOne({ bot_id: botId });

    if (!mainAIModel) {
      return next({
        message: `bot doesn't exists in database`,
        statusCode: 500,
      });
    }

    const request = await fetch(baseUrl, {
      method: "POST",
      headers: requestHeaders(),
      body: JSON.stringify({
        botId,
        user: { id: req.user._id, name: "" },
      }),
    });
    const data = await request.json();
    if (request.status === 200) {
      const createSession = await sessionModel.create({
        session_id: data.id,
        bot_id: botId,
        user: req.user._id,
      });
      if (createSession) {
        return res.status(201).json(data);
      }
    }
    return next({ message: data.message, statusCode: data.status });
  } catch (err) {
    console.log(err);
    return next(err);
  }
};

exports.deleteChat = async (req, res, next) => {
  try {
    const { chatSessionId } = req.params;
    const mainSession = await sessionModel.findOne({
      user: req.user._id,
      session_id: chatSessionId,
    });

    if (!mainSession) {
      return next({ message: "session not found", statusCode: 404 });
    }

    const deleteSession = await fetch(`${baseUrl}/${chatSessionId}`, {
      method: "DELETE",
      headers: requestHeaders(),
    });

    if (deleteSession.status === 200) {
      const deleteSessionFromDB = await sessionModel.deleteOne({
        user: req.user._id,
        session_id: chatSessionId,
      });
      return res.status(200).json({ message: "session removed Successfully" });
    }

    return res
      .status(deleteSession.status)
      .json({ message: "somthing went wrong!", details: "somthing-wrong" });
  } catch (err) {
    return next(err);
  }
};

exports.sendMessageStream = async (req, res, next) => {
  try {
    const { chatSessionId } = req.params;

    const mainSession = await sessionModel
      .findOne({
        session_id: chatSessionId,
      })
      .populate("user");

    if (!mainSession) {
      return next({ message: "session not found!", statusCode: 404 });
    }

    const mainAIModel = await aiModel.findOne({ bot_id: mainSession.bot_id });

    if (!mainAIModel) {
      return next({
        message: `bot doesn't exists in database`,
        statusCode: 500,
      });
    }

    if (mainSession.user.coins < mainAIModel.required_coin_balance) {
      return next({
        message: `At least ${mainAIModel.required_coin_balance} coins are required`,
        statusCode: 403,
      });
    }

    // return res.json(mainSession);

    // message از FormData به صورت رشته می‌آید
    const message = req.body.message;
    let attachments = [];

    // اگر فایل وجود داشت
    if (req.files && req.files.length > 0) {
      const formData = new FormData();

      for (const file of req.files) {
        // console.log(file);
        //image/webp & image/gif & image/jpeg & image/png
        const fileType = {
          IMAGE: new Set(["png", "jpg", "jpeg", "gif", "webp"]),
          TEXT: new Set([
            "docx",
            "doc",
            "txt",
            "md",
            "rtf",
            "csv",
            "xlsx",
            "xls",
            "json",
            "xml",
            "pptx",
          ]),
          FILE: new Set(["pdf"]),
        };
        // const banExtention = new Set(["pptx"]);

        const ext = path.extname(file.originalname).slice(1).toLowerCase();

        if (!fileType.IMAGE.has(ext)) {
          return next({
            message: "unsupported file type",
            details: "unsupported-extension",
            statusCode: 400,
          });
        }

        formData.append(
          "files",
          new File([file.buffer], file.originalname, {
            type: file.mimetype,
          }),
        );
      }

      const uploadAttachmentsResponse = await fetch(
        "https://api.metisai.ir/api/v1/storage",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${API_KEY}` },
          body: formData,
        },
      );
      const uploadData = await uploadAttachmentsResponse.json();

      if (uploadAttachmentsResponse.status !== 200) {
        return res.status(uploadAttachmentsResponse.status).json(uploadData);
      }

      for (file of uploadData.files) {
        attachments.push({ content: file.url, contentType: "IMAGE" });
      }
    }

    // ارسال پیام به Metis

    const bodyMessage = {
      message: {
        content: message,
        type: "USER",
      },
    };
    if (attachments.length) {
      bodyMessage.message.attachments = attachments;
    }

    const metisResponse = await fetch(
      `${baseUrl}/${chatSessionId}/message/stream`,
      {
        method: "POST",
        headers: requestHeaders(),
        body: JSON.stringify(bodyMessage),
      },
    );

    if (!metisResponse.ok) {
      const errorData = await metisResponse.json();
      return res.status(metisResponse.status).json(errorData);
    }
    res.status(metisResponse.status);
    res.setHeader("Content-Type", metisResponse.headers.get("content-type"));
    const reader = metisResponse.body.getReader();
    const decoder = new TextDecoder();

    let buffer = "";
    let lastEvent = null;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split("\n\n");
      buffer = events.pop();

      for (const event of events) {
        const line = event.split("\n").find((l) => l.startsWith("data:"));

        if (!line) continue;

        const json = JSON.parse(line.slice(5).trim());

        lastEvent = json;

        // آخرین event را به کلاینت نفرست
        if (lastEvent.finishReason === "STOP") {
          if (lastEvent.message) {
            res.write(
              `data: ${JSON.stringify({
                message: lastEvent.message,
              })}\n\n`,
            );
          }
          continue;
        }

        res.write(event + "\n\n");
      }
    }

    const totalCost = lastEvent.financial.totalCost;
    const finalCost = totalCost * (1 + process.env.PROFIT_PERCENT / 100);
    const coinsToDeduct = Math.max(
      1,
      Math.ceil(finalCost / process.env.COIN_VALUE),
    );

    console.log("totalCost : ", totalCost);
    console.log("finalCost : ", finalCost);
    console.log("coin decrease : ", coinsToDeduct);

    const decreaseUserCoins = await userModel.findByIdAndUpdate(
      mainSession.user._id,
      {
        $inc: { coins: -coinsToDeduct },
      },
      { returnDocument: "after" },
    );

    res.write(
      `data: ${JSON.stringify({
        type: "coins",
        coins: decreaseUserCoins.coins,
      })}\n\n`,
    );

    res.end();

    console.log("token : ", lastEvent.financial.outputTokens);
  } catch (err) {
    next(err);
  }
};
