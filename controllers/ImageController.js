import Usermodel from '../models/Usermodel.js';

export const generateImage = async (req, res) => {
  try {
    const { prompt } = req.body;
    const userId = req.userId;

    // 🔹 Check user & prompt
    const user = await Usermodel.findById(userId);
    if (!user || !prompt) {
      return res.json({ success: false, message: "Missing details" });
    }

    // 🔹 Check credits
    if (user.creditBalance <= 0) {
      return res.json({ 
        success: false, 
        message: "No credit balance", 
        creditBalance: user.creditBalance 
      });
    }

    // ✅ Native FormData (no need to install `form-data`)
    const form = new FormData();
    form.append('prompt', prompt);

    // 🔹 Call ClipDrop API
    const response = await fetch('https://clipdrop-api.co/text-to-image/v1', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.CLIPDROP_API,
      },
      body: form,
    });

    // 🔹 Handle API error
    if (!response.ok) {
      const errMsg = await response.text();
      return res.json({ success: false, message: errMsg });
    }

    // 🔹 Convert response to Base64 image
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Image = buffer.toString('base64');
    const resultImage = `data:image/png;base64,${base64Image}`;

    // 🔹 Deduct 1 credit
    await Usermodel.findByIdAndUpdate(
      user._id,
      { $inc: { creditBalance: -1 } },
      { new: true }
    );

    // 🔹 Success response
    res.json({
      success: true,
      message: "Image Generated",
      creditBalance: user.creditBalance - 1,
      resultImage,
    });

  } catch (error) {
    console.error("Image generation error:", error);
    res.json({ success: false, message: error.message });
  }
};
