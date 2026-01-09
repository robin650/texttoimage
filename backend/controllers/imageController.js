// import userModel from "../models/userModel.js";
// import FormData from 'form-data'
// import axios from 'axios'


// export const generateImage =async (req,res) =>{
//       try {
//         const {userId,prompt} =req.body;

//         const user =await userModel.findById(userId)
//         if(!user || !prompt){
//             return res.json({success:false,message:"missing details"})
            
//         }
//         if(user.creditBalance ==0 ||userModel.creditBalance <0){
//             return res.json({success:false,message:"no credit balace",creditBalance: user.creditBalance})
//         }


//         const formData =new FormData()
//         formData.append('prompt',prompt)

//         const {data}= await axios.post('https://clipdrop-api.co/text-to-image/v1',formData,
//             {
//             headers: {
//                 'x-api-key': process.env.CLIPDROP_API,
//               },
//               responseType:'arraybuffer'
//         })
//         const base64Image =Buffer.from(data,'binary').toString('base64')

//         const resultImage = `data:image/png;base64,${base64Image}`

//         await userModel.findByIdAndUpdate(user._id,{creditBalance:user.creditBalance -1})

//         res.json({
//             success:true,
//             message:"Image Generated",
//             creditBalance:user.creditBalance-1,
//             resultImage
//         })
//       } catch (error) {
//         console.log(error.message)
//         res.json({success:false,message:error.message})
         
//       }
// }


import userModel from "../models/userModel.js";
import FormData from "form-data";
import axios from "axios";

export const generateImage = async (req, res) => {
  try {
    const {  prompt } = req.body;
    const userId=req.userId

    // 1. Validate input
    if (!userId || !prompt) {
      return res.json({
        success: false,
        message: "Missing details"
      });
    }

    // 2. Find user
    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    // 3. Check credit balance
    if (user.creditBalance <= 0) {
      return res.json({
        success: false,
        message: "No credit balance",
        creditBalance: user.creditBalance
      });
    }

    // 4. Prepare FormData
    const formData = new FormData();
    formData.append("prompt", prompt);

    // 5. Call ClipDrop API
    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API,
          ...formData.getHeaders()
        },
        responseType: "arraybuffer"
      }
    );

    // 6. Convert image to base64
    const base64Image = Buffer.from(data).toString("base64");
    const resultImage = `data:image/png;base64,${base64Image}`;

    // 7. Deduct credit
    user.creditBalance -= 1;
    await user.save();

    // 8. Send response
    res.json({
      success: true,
      message: "Image Generated",
      creditBalance: user.creditBalance,
      resultImage
    });

  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message
    });
  }
};
