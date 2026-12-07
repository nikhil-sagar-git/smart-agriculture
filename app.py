# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from dotenv import load_dotenv
# from groq import Groq

# import joblib
# import numpy as np
# import os
# import json







# from pathlib import Path
# from PIL import Image, ImageOps, UnidentifiedImageError
# from threading import Lock










# load_dotenv()

# app = Flask(__name__)

# CORS(
#     app,
#     resources={
#         r"/*": {
#             "origins": [
#                 "https://smart-agriculture-sigma-seven.vercel.app",
#                 "http://localhost:5173"
#             ]
#         }
#     },
#     allow_headers=["Content-Type", "Authorization"],
#     methods=["GET", "POST", "OPTIONS"]
# )

# # =====================================================
# # LAZY MODEL LOADING (IMPORTANT FOR RENDER)
# # =====================================================

# cropmodel = None
# fertilizermodel = None

# def load_models():
#     global cropmodel, fertilizermodel

#     if cropmodel is None:
#         cropmodel = joblib.load("cropRecommendation.pkl")

#     if fertilizermodel is None:
#         fertilizermodel = joblib.load("FertilizerRecommendation.pkl")


# # =====================================================
# # LABELS
# # =====================================================

# crop_labels = [
#     'apple','banana','blackgram','chickpea','coconut','coffee','cotton',
#     'grapes','jute','kidneybeans','lentil','maize','mango','mothbeans',
#     'mungbean','muskmelon','orange','papaya','pigeonpeas','pomegranate',
#     'rice','watermelon'
# ]

# labels_fertilizer = [
#     'Balanced NPK Fertilizer','Compost','DAP','General Purpose Fertilizer',
#     'Gypsum','Lime','Muriate of Potash','Organic Fertilizer','Urea',
#     'Water Retaining Fertilizer'
# ]

# crop_dict = {
#     0: "Adzuki Beans",1: "Black gram",2: "Chickpea",3: "Coconut",
#     4: "Coffee",5: "Cotton",6: "Ground Nut",7: "Jute",
#     8: "Kidney Beans",9: "Lentil",10: "Moth Beans",11: "Mung Bean",
#     12: "Peas",13: "Pigeon Peas",14: "Rubber",15: "Sugarcane",
#     16: "Tea",17: "Tobacco",18: "apple",19: "banana",20: "grapes",
#     21: "maize",22: "mango",23: "millet",24: "muskmelon",
#     25: "orange",26: "papaya",27: "pomegranate",
#     28: "rice",29: "watermelon",30: "wheat"
# }

# # =====================================================
# # CROP PREDICTION
# # =====================================================

# @app.route("/predict", methods=["POST"])
# def predict():
#     try:
#         load_models()

#         data = request.json

#         features = np.array([[
#             float(data["nitrogen"]),
#             float(data["phosporous"]),
#             float(data["potash"]),
#             float(data["temperature"]),
#             float(data["humidity"]),
#             float(data["ph"]),
#             float(data["rainfall"])
#         ]])

#         prediction = cropmodel.predict(features)[0]
#         crop_name = crop_labels[prediction]

#         return jsonify({"crop": crop_name})

#     except Exception as e:
#         return jsonify({"error": str(e)})


# # =====================================================
# # FERTILIZER PREDICTION
# # =====================================================

# @app.route("/predictfertilizer", methods=["POST"])
# def predictfertilizer():
#     try:
#         load_models()

#         data = request.json

#         cropdata = list(crop_dict.keys())[
#             list(crop_dict.values()).index(data["Crop"])
#         ]

#         features = np.array([[
#             float(data["PH"]),
#             float(data["Nitrogen"]),
#             float(data["Phosphorous"]),
#             float(data["Potassium"]),
#             float(data["Temperature"]),
#             float(data["Rainfall"]),
#             float(data["Moisture"]),
#             float(cropdata)
#         ]])

#         prediction = fertilizermodel.predict(features)[0]
#         fertilizername = labels_fertilizer[prediction]

#         remark = "Suitable for general use across various soil and crop types."

#         if fertilizername == "Compost":
#             remark = "Improves soil structure and organic matter."
#         elif fertilizername == "Urea":
#             remark = "High nitrogen for leafy growth."
#         elif fertilizername == "DAP":
#             remark = "Supports root development with phosphorus."
#         elif fertilizername == "Lime":
#             remark = "Neutralizes acidic soil."
#         elif fertilizername == "Gypsum":
#             remark = "Improves soil structure and reduces salinity."

#         return jsonify({
#             "fertilizername": fertilizername,
#             "remark": remark
#         })

#     except Exception as e:
#         return jsonify({"error": str(e)})





# GROQ_API_KEY = os.getenv("GROQ_API_KEY")
# GROQ_MODEL = os.getenv("GROQ_MODEL")

# groq_client = (
#     Groq(api_key=GROQ_API_KEY)
#     if GROQ_API_KEY
#     else None
# )

# SYSTEM_PROMPT = """
# You are the Smart AI Agriculture Assistant.

# Help farmers with:
# - Crop recommendations
# - Fertilizer recommendations
# - Soil nutrients and soil pH
# - Irrigation and farming practices
# - General plant disease questions

# You have two tools:
# 1. predict_crop
# 2. predict_fertilizer

# Rules:
# - Use predict_crop when the user wants a crop prediction
#   and has provided every required crop input.
# - Crop inputs are nitrogen, phosporous, potash,
#   temperature, humidity, ph and rainfall.
# - Use predict_fertilizer when the user wants a fertilizer
#   prediction and has provided every required input.
# - Fertilizer inputs are PH, Nitrogen, Phosphorous,
#   Potassium, Temperature, Rainfall, Moisture and Crop.
# - Do not invent, assume or silently fill in missing values.
# - If inputs are missing, ask the user for them.
# - Use tool results as the source of model predictions.
# - Explain results in simple language.
# - Never claim that you ran a disease detection model
#   or checked live weather because those tools are not available.
# - Clearly distinguish general guidance from model predictions.
# """


# # =====================================================
# # LLM TOOL DEFINITIONS
# # =====================================================

# TOOLS = [
#     {
#         "type": "function",
#         "function": {
#             "name": "predict_crop",
#             "description": (
#                 "Predict a suitable crop using the existing "
#                 "crop machine learning model."
#             ),
#             "parameters": {
#                 "type": "object",
#                 "properties": {
#                     "nitrogen": {
#                         "type": "number",
#                         "description": "Soil nitrogen value"
#                     },
#                     "phosporous": {
#                         "type": "number",
#                         "description": "Soil phosphorus value; use this exact spelling"
#                     },
#                     "potash": {
#                         "type": "number",
#                         "description": "Soil potassium value"
#                     },
#                     "temperature": {"type": "number"},
#                     "humidity": {"type": "number"},
#                     "ph": {"type": "number"},
#                     "rainfall": {"type": "number"}
#                 },
#                 "required": [
#                     "nitrogen",
#                     "phosporous",
#                     "potash",
#                     "temperature",
#                     "humidity",
#                     "ph",
#                     "rainfall"
#                 ],
#                 "additionalProperties": False
#             }
#         }
#     },
#     {
#         "type": "function",
#         "function": {
#             "name": "predict_fertilizer",
#             "description": (
#                 "Predict a fertilizer using the existing "
#                 "fertilizer machine learning model."
#             ),
#             "parameters": {
#                 "type": "object",
#                 "properties": {
#                     "PH": {"type": "number"},
#                     "Nitrogen": {"type": "number"},
#                     "Phosphorous": {"type": "number"},
#                     "Potassium": {"type": "number"},
#                     "Temperature": {"type": "number"},
#                     "Rainfall": {"type": "number"},
#                     "Moisture": {"type": "number"},
#                     "Crop": {
#                         "type": "string",
#                         "enum": list(crop_dict.values())
#                     }
#                 },
#                 "required": [
#                     "PH",
#                     "Nitrogen",
#                     "Phosphorous",
#                     "Potassium",
#                     "Temperature",
#                     "Rainfall",
#                     "Moisture",
#                     "Crop"
#                 ],
#                 "additionalProperties": False
#             }
#         }
#     }
# ]


# # =====================================================
# # CHAT TOOL ROUTER
# # =====================================================

# TOOL_FUNCTIONS = {
#     "predict_crop": get_crop_prediction,
#     "predict_fertilizer": get_fertilizer_prediction
# }


# def execute_tool(tool_name, arguments):
#     """
#     Run only explicitly allowed tools.
#     Never execute arbitrary functions selected by the LLM.
#     """

#     function = TOOL_FUNCTIONS.get(tool_name)

#     if function is None:
#         raise ValueError("Unsupported chatbot tool")

#     if not isinstance(arguments, dict):
#         raise ValueError("Invalid tool arguments")

#     # Basic numeric range checks.
#     # Adjust these ranges to match your model's training data.
#     if tool_name == "predict_crop":
#         ranges = {
#             "nitrogen": (0, 300),
#             "phosporous": (0, 300),
#             "potash": (0, 300),
#             "temperature": (-10, 70),
#             "humidity": (0, 100),
#             "ph": (0, 14),
#             "rainfall": (0, 10000)
#         }

#         for key, (minimum, maximum) in ranges.items():
#             value = arguments.get(key)

#             if isinstance(value, bool) or not isinstance(
#                 value, (int, float)
#             ):
#                 raise ValueError(f"{key} must be numeric")

#             if not minimum <= value <= maximum:
#                 raise ValueError(f"{key} is outside the allowed range")

#     elif tool_name == "predict_fertilizer":
#         ranges = {
#             "PH": (0, 14),
#             "Nitrogen": (0, 300),
#             "Phosphorous": (0, 300),
#             "Potassium": (0, 300),
#             "Temperature": (-10, 70),
#             "Rainfall": (0, 10000),
#             "Moisture": (0, 100)
#         }

#         for key, (minimum, maximum) in ranges.items():
#             value = arguments.get(key)

#             if isinstance(value, bool) or not isinstance(
#                 value, (int, float)
#             ):
#                 raise ValueError(f"{key} must be numeric")

#             if not minimum <= value <= maximum:
#                 raise ValueError(f"{key} is outside the allowed range")

#         crop_name = arguments.get("Crop")

#         if crop_name not in crop_dict.values():
#             raise ValueError("Unsupported crop name")

#     return function(arguments)


# # =====================================================
# # CHAT ENDPOINT
# # =====================================================

# @app.route("/chat", methods=["POST"])
# def chat():
#     if groq_client is None or not GROQ_MODEL:
#         return jsonify({
#             "error": (
#                 "Chatbot is not configured. Set GROQ_API_KEY "
#                 "and GROQ_MODEL in the environment."
#             )
#         }), 503

#     data = request.get_json(silent=True) or {}
#     user_message = data.get("message")

#     if not isinstance(user_message, str) or not user_message.strip():
#         return jsonify({
#             "error": "Please enter a message."
#         }), 400

#     if len(user_message) > 5000:
#         return jsonify({
#             "error": "Message is too long. Maximum 5000 characters."
#         }), 400

#     messages = [
#         {"role": "system", "content": SYSTEM_PROMPT},
#         {"role": "user", "content": user_message.strip()}
#     ]

#     try:
#         # Allow a maximum of three tool-calling rounds.
#         for _ in range(3):
#             response = groq_client.chat.completions.create(
#                 model=GROQ_MODEL,
#                 messages=messages,
#                 tools=TOOLS,
#                 tool_choice="auto",
#                 temperature=0.2
#             )

#             assistant_message = response.choices[0].message

#             if not assistant_message.tool_calls:
#                 return jsonify({
#                     "reply": assistant_message.content or ""
#                 })

#             # Append the assistant's tool request to the conversation.
#             messages.append(
#                 assistant_message.model_dump(exclude_none=True)
#             )

#             for tool_call in assistant_message.tool_calls:
#                 tool_name = tool_call.function.name

#                 try:
#                     arguments = json.loads(
#                         tool_call.function.arguments
#                     )

#                     result = execute_tool(tool_name, arguments)

#                     tool_result = {
#                         "success": True,
#                         "result": result
#                     }

#                 except (ValueError, TypeError, KeyError) as exc:
#                     tool_result = {
#                         "success": False,
#                         "error": str(exc)
#                     }

#                 messages.append({
#                     "role": "tool",
#                     "tool_call_id": tool_call.id,
#                     "content": json.dumps(tool_result)
#                 })

#         # If the tool-call limit is reached, do not execute
#         # any additional tools.
#         return jsonify({
#             "reply": (
#                 "I couldn't complete that prediction in this attempt. "
#                 "Please try again with the required input values."
#             )
#         })

#     except Exception:
#         app.logger.exception("Chatbot request failed")
#         return jsonify({
#             "error": "The agriculture chatbot is temporarily unavailable."
#         }), 502






# # =====================================================
# # PLANT DISEASE DETECTION - MOBILENETV2
# # =====================================================

# BASE_DIR = Path(__file__).resolve().parent
# DISEASE_MODEL_DIR = BASE_DIR / "models"

# IMG_SIZE = 160

# SUPPORTED_PLANTS = ["pepper", "potato", "tomato"]

# disease_models = {}
# disease_classes = {}

# disease_model_lock = Lock()


# # =====================================================
# # LAZY LOADING OF DISEASE DETECTION MODELS
# # =====================================================

# def load_disease_model(plant):

#     with disease_model_lock:

#         if plant not in disease_models:

#             import tensorflow as tf

#             model_path = (
#                 DISEASE_MODEL_DIR / f"{plant}_model.keras"
#             )

#             classes_path = (
#                 DISEASE_MODEL_DIR / f"{plant}_classes.json"
#             )

#             if not model_path.is_file():
#                 raise FileNotFoundError(
#                     f"Model not found for {plant}"
#                 )

#             if not classes_path.is_file():
#                 raise FileNotFoundError(
#                     f"Class labels not found for {plant}"
#                 )

#             model = tf.keras.models.load_model(
#                 model_path,
#                 compile=False
#             )

#             with open(classes_path, "r") as file:
#                 classes = json.load(file)

#             if model.output_shape[-1] != len(classes):
#                 raise ValueError("Model and class labels mismatch")

#             disease_models[plant] = model
#             disease_classes[plant] = classes

#             print(f"{plant.capitalize()} model loaded")

#     return disease_models[plant], disease_classes[plant]


# # =====================================================
# # PLANT DISEASE PREDICTION API
# # =====================================================

# @app.route("/predictdisease", methods=["POST"])
# def predictdisease():

#     try:

#         # Get selected plant from frontend dropdown
#         plant = request.form.get(
#             "plant", ""
#         ).strip().lower()

#         # Validate selected plant
#         if plant not in SUPPORTED_PLANTS:

#             return jsonify({
#                 "success": False,
#                 "error": "Please select Pepper, Potato or Tomato"
#             }), 400

#         # Validate uploaded image
#         if "image" not in request.files:

#             return jsonify({
#                 "success": False,
#                 "error": "Please upload a leaf image"
#             }), 400

#         image_file = request.files["image"]

#         if image_file.filename == "":

#             return jsonify({
#                 "success": False,
#                 "error": "No image selected"
#             }), 400

#         # Limit uploaded image size to 5 MB
#         image_file.stream.seek(0, 2)
#         file_size = image_file.stream.tell()
#         image_file.stream.seek(0)

#         if file_size > 5 * 1024 * 1024:

#             return jsonify({
#                 "success": False,
#                 "error": "Image size must be less than 5 MB"
#             }), 413

#         # Read and preprocess image
#         with Image.open(image_file.stream) as uploaded_image:

#             image = ImageOps.exif_transpose(uploaded_image)

#             image = image.convert("RGB")

#             image = image.resize(
#                 (IMG_SIZE, IMG_SIZE),
#                 Image.Resampling.BILINEAR
#             )

#             image_array = np.array(
#                 image,
#                 dtype=np.float32
#             )

#         image_array = np.expand_dims(
#             image_array,
#             axis=0
#         )

#         # Load model based on selected plant
#         model, class_names = load_disease_model(plant)

#         # Predict disease
#         predictions = model.predict(
#             image_array,
#             verbose=0
#         )[0]

#         predicted_index = int(
#             np.argmax(predictions)
#         )

#         confidence = float(
#             predictions[predicted_index]
#         ) * 100

#         raw_disease = class_names[predicted_index]

#         # Format disease name
#         disease_name = " ".join(
#             raw_disease.replace("_", " ").split()
#         )

#         # Remove crop name from disease label
#         if disease_name.lower().startswith(plant + " "):
#             disease_name = disease_name[len(plant):].strip()

#         if disease_name.lower().startswith("bell "):
#             disease_name = disease_name[5:].strip()

#         disease_name = disease_name.title()

#         # Determine plant health status
#         is_healthy = "healthy" in raw_disease.lower()

#         status = "Healthy" if is_healthy else "Diseased"

#         return jsonify({
#             "success": True,
#             "plant": plant.capitalize(),
#             "disease": disease_name,
#             "class_name": raw_disease,
#             "confidence": round(confidence, 2),
#             "status": status,
#             "is_healthy": is_healthy
#         }), 200

#     except (
#         UnidentifiedImageError,
#         Image.DecompressionBombError,
#         OSError
#     ) as e:

#         if isinstance(e, FileNotFoundError):
#             app.logger.exception("Disease model file missing")

#             return jsonify({
#                 "success": False,
#                 "error": "Disease model is unavailable"
#             }), 500

#         return jsonify({
#             "success": False,
#             "error": "Unable to process the uploaded image"
#         }), 400

#     except Exception:

#         app.logger.exception("Disease prediction failed")

#         return jsonify({
#             "success": False,
#             "error": "Disease prediction failed"
#         }), 500


# # =====================================================
# # START SERVER (RENDER SAFE)
# # =====================================================

# if __name__ == "__main__":
#     print("Server starting...")

#     port = int(os.environ.get("PORT", 5000))
#     app.run(host="0.0.0.0", port=port)



from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from groq import Groq
from pathlib import Path
from PIL import Image, ImageOps, UnidentifiedImageError
from threading import Lock
import joblib
import numpy as np
import os
import json

load_dotenv()
app = Flask(__name__)
CORS(app, resources={r'/*': {'origins': [
    'https://smart-agriculture-sigma-seven.vercel.app',
    'http://localhost:5173'
]}}, allow_headers=['Content-Type', 'Authorization'],
     methods=['GET', 'POST', 'OPTIONS'])
BASE_DIR = Path(__file__).resolve().parent

# Lazy loading of recommendation models
cropmodel = None
fertilizermodel = None
model_lock = Lock()

def load_models():
    global cropmodel, fertilizermodel
    with model_lock:
        if cropmodel is None:
            cropmodel = joblib.load(BASE_DIR / 'cropRecommendation.pkl')
        if fertilizermodel is None:
            fertilizermodel = joblib.load(BASE_DIR / 'FertilizerRecommendation.pkl')

crop_labels = [
    'apple','banana','blackgram','chickpea','coconut','coffee','cotton',
    'grapes','jute','kidneybeans','lentil','maize','mango','mothbeans',
    'mungbean','muskmelon','orange','papaya','pigeonpeas','pomegranate',
    'rice','watermelon'
]
labels_fertilizer = [
    'Balanced NPK Fertilizer','Compost','DAP','General Purpose Fertilizer',
    'Gypsum','Lime','Muriate of Potash','Organic Fertilizer','Urea',
    'Water Retaining Fertilizer'
]
crop_dict = {
    0:'Adzuki Beans',1:'Black gram',2:'Chickpea',3:'Coconut',4:'Coffee',
    5:'Cotton',6:'Ground Nut',7:'Jute',8:'Kidney Beans',9:'Lentil',
    10:'Moth Beans',11:'Mung Bean',12:'Peas',13:'Pigeon Peas',14:'Rubber',
    15:'Sugarcane',16:'Tea',17:'Tobacco',18:'apple',19:'banana',20:'grapes',
    21:'maize',22:'mango',23:'millet',24:'muskmelon',25:'orange',26:'papaya',
    27:'pomegranate',28:'rice',29:'watermelon',30:'wheat'
}
CROP_FIELDS = ['nitrogen','phosporous','potash','temperature','humidity','ph','rainfall']
FERT_FIELDS = ['PH','Nitrogen','Phosphorous','Potassium','Temperature','Rainfall','Moisture']

# Shared prediction functions (used by API routes and chatbot)
def get_crop_prediction(data):
    load_models()
    features = np.array([[float(data[key]) for key in CROP_FIELDS]])
    prediction = cropmodel.predict(features)[0]
    return {'crop': crop_labels[int(prediction)]}

def get_fertilizer_prediction(data):
    load_models()
    cropdata = list(crop_dict.keys())[list(crop_dict.values()).index(data['Crop'])]
    features = np.array([[float(data[key]) for key in FERT_FIELDS] + [float(cropdata)]])
    prediction = fertilizermodel.predict(features)[0]
    name = labels_fertilizer[int(prediction)]
    remarks = {
        'Compost':'Improves soil structure and organic matter.',
        'Urea':'High nitrogen for leafy growth.',
        'DAP':'Supports root development with phosphorus.',
        'Lime':'Neutralizes acidic soil.',
        'Gypsum':'Improves soil structure and reduces salinity.'
    }
    return {'fertilizername': name, 'remark': remarks.get(name,
        'Suitable for general use across various soil and crop types.')}

@app.route('/predict', methods=['POST'])
def predict():
    try:
        return jsonify(get_crop_prediction(request.get_json()))
    except Exception as e:
        return jsonify({'error': str(e)})

@app.route('/predictfertilizer', methods=['POST'])
def predictfertilizer():
    try:
        return jsonify(get_fertilizer_prediction(request.get_json()))
    except Exception as e:
        return jsonify({'error': str(e)})

# Groq chatbot
GROQ_API_KEY = os.getenv('GROQ_API_KEY')
GROQ_MODEL = os.getenv('GROQ_MODEL')
groq_client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None
SYSTEM_PROMPT = '''You are the Smart AI Agriculture Assistant.
Help farmers with crop recommendations, fertilizer recommendations, soil nutrients
and pH, irrigation, farming practices and general plant disease questions.
You have two tools: predict_crop and predict_fertilizer.
Use predict_crop when a crop prediction is requested and all inputs are provided:
nitrogen, phosporous, potash, temperature, humidity, ph and rainfall.
Use predict_fertilizer when a fertilizer prediction is requested and all inputs
are provided: PH, Nitrogen, Phosphorous, Potassium, Temperature, Rainfall, Moisture and Crop.
Do not invent, assume or silently fill in missing values. Ask for missing inputs.
Use tool results as the source of model predictions. Explain results simply.
Never claim to run disease detection or check live weather because those chatbot
tools are not available. Distinguish general guidance from model predictions.'''

TOOLS = [
    {'type':'function','function':{
        'name':'predict_crop',
        'description':'Predict a suitable crop using the existing crop ML model.',
        'parameters':{'type':'object',
            'properties':{key:{'type':'number'} for key in CROP_FIELDS},
            'required':CROP_FIELDS,'additionalProperties':False}}},
    {'type':'function','function':{
        'name':'predict_fertilizer',
        'description':'Predict a fertilizer using the existing fertilizer ML model.',
        'parameters':{'type':'object',
            'properties':{**{key:{'type':'number'} for key in FERT_FIELDS},
                          'Crop':{'type':'string','enum':list(crop_dict.values())}},
            'required':FERT_FIELDS + ['Crop'],'additionalProperties':False}}}
]
TOOL_FUNCTIONS = {
    'predict_crop':get_crop_prediction,
    'predict_fertilizer':get_fertilizer_prediction
}

def execute_tool(tool_name, arguments):
    function = TOOL_FUNCTIONS.get(tool_name)
    if function is None:
        raise ValueError('Unsupported chatbot tool')
    if not isinstance(arguments, dict):
        raise ValueError('Invalid tool arguments')
    if tool_name == 'predict_crop':
        ranges = {'nitrogen':(0,300),'phosporous':(0,300),'potash':(0,300),
                  'temperature':(-10,70),'humidity':(0,100),'ph':(0,14),'rainfall':(0,10000)}
    else:
        ranges = {'PH':(0,14),'Nitrogen':(0,300),'Phosphorous':(0,300),
                  'Potassium':(0,300),'Temperature':(-10,70),'Rainfall':(0,10000),'Moisture':(0,100)}
        if arguments.get('Crop') not in crop_dict.values():
            raise ValueError('Unsupported crop name')
    for key, (minimum, maximum) in ranges.items():
        value = arguments.get(key)
        if isinstance(value, bool) or not isinstance(value, (int,float)):
            raise ValueError(f'{key} must be numeric')
        if not minimum <= value <= maximum:
            raise ValueError(f'{key} is outside the allowed range')
    return function(arguments)

@app.route('/chat', methods=['POST'])
def chat():
    if groq_client is None or not GROQ_MODEL:
        return jsonify({'error':'Chatbot is not configured. Set GROQ_API_KEY and GROQ_MODEL in the environment.'}), 503
    data = request.get_json(silent=True) or {}
    user_message = data.get('message') if isinstance(data, dict) else None
    if not isinstance(user_message, str) or not user_message.strip():
        return jsonify({'error':'Please enter a message.'}), 400
    if len(user_message) > 5000:
        return jsonify({'error':'Message is too long. Maximum 5000 characters.'}), 400
    messages = [{'role':'system','content':SYSTEM_PROMPT},
                {'role':'user','content':user_message.strip()}]
    try:
        for _ in range(3):
            response = groq_client.chat.completions.create(
                model=GROQ_MODEL, messages=messages, tools=TOOLS,
                tool_choice='auto', temperature=0.2)
            assistant_message = response.choices[0].message
            if not assistant_message.tool_calls:
                return jsonify({'reply':assistant_message.content or ''})
            messages.append(assistant_message.model_dump(exclude_none=True))
            for tool_call in assistant_message.tool_calls:
                try:
                    arguments = json.loads(tool_call.function.arguments)
                    result = execute_tool(tool_call.function.name, arguments)
                    tool_result = {'success':True,'result':result}
                except (ValueError, TypeError, KeyError) as exc:
                    tool_result = {'success':False,'error':str(exc)}
                messages.append({'role':'tool','tool_call_id':tool_call.id,
                                 'content':json.dumps(tool_result)})
        return jsonify({'reply':"I couldn't complete that prediction in this attempt. Please try again with the required input values."})
    except Exception:
        app.logger.exception('Chatbot request failed')
        return jsonify({'error':'The agriculture chatbot is temporarily unavailable.'}), 502

# MobileNetV2 plant disease detection
DISEASE_MODEL_DIR = BASE_DIR / 'models'
IMG_SIZE = 160
SUPPORTED_PLANTS = ['pepper','potato','tomato']
disease_models = {}
disease_classes = {}
disease_model_lock = Lock()

def load_disease_model(plant):
    with disease_model_lock:
        if plant not in disease_models:
            model_path = DISEASE_MODEL_DIR / f'{plant}_model.keras'
            classes_path = DISEASE_MODEL_DIR / f'{plant}_classes.json'
            if not model_path.is_file() or not classes_path.is_file():
                raise FileNotFoundError(f'Model or class labels not found for {plant}')
            import tensorflow as tf
            model = tf.keras.models.load_model(model_path, compile=False)
            with open(classes_path, 'r', encoding='utf-8') as file:
                classes = json.load(file)
            if model.output_shape[-1] != len(classes):
                raise ValueError('Model and class labels mismatch')
            disease_models[plant] = model
            disease_classes[plant] = classes
            print(f'{plant.capitalize()} model loaded', flush=True)
        return disease_models[plant], disease_classes[plant]

@app.route('/predictdisease', methods=['POST'])
def predictdisease():
    plant = request.form.get('plant','').strip().lower()
    if plant not in SUPPORTED_PLANTS:
        return jsonify({'success':False,'error':'Please select Pepper, Potato or Tomato'}), 400
    image_file = request.files.get('image')
    if image_file is None or not image_file.filename:
        return jsonify({'success':False,'error':'Please upload a leaf image'}), 400
    try:
        image_file.stream.seek(0,2)
        file_size = image_file.stream.tell()
        image_file.stream.seek(0)
        if file_size > 5 * 1024 * 1024:
            return jsonify({'success':False,'error':'Image size must be less than 5 MB'}), 413
        with Image.open(image_file.stream) as uploaded_image:
            image = ImageOps.exif_transpose(uploaded_image).convert('RGB')
            image = image.resize((IMG_SIZE, IMG_SIZE), Image.Resampling.BILINEAR)
            image_array = np.expand_dims(np.array(image,dtype=np.float32),axis=0)
    except (UnidentifiedImageError, Image.DecompressionBombError, OSError, ValueError):
        return jsonify({'success':False,'error':'Unable to process the uploaded image'}), 400
    try:
        model, class_names = load_disease_model(plant)
        # Rescaling is already included inside the trained model.
        predictions = model.predict(image_array,verbose=0)[0]
        predicted_index = int(np.argmax(predictions))
        confidence = float(predictions[predicted_index])*100
        raw_disease = class_names[predicted_index]
        disease_name = ' '.join(raw_disease.replace('_',' ').split())
        if disease_name.lower().startswith(plant + ' '):
            disease_name = disease_name[len(plant):].strip()
        if disease_name.lower().startswith('bell '):
            disease_name = disease_name[5:].strip()
        is_healthy = 'healthy' in raw_disease.lower()
        return jsonify({'success':True,'plant':plant.capitalize(),
                        'disease':disease_name.title(),'class_name':raw_disease,
                        'confidence':round(confidence,2),
                        'status':'Healthy' if is_healthy else 'Diseased',
                        'is_healthy':is_healthy}), 200
    except FileNotFoundError:
        app.logger.exception('Disease model file missing')
        return jsonify({'success':False,'error':'Disease model is unavailable'}), 500
    except Exception:
        app.logger.exception('Disease prediction failed')
        return jsonify({'success':False,'error':'Disease prediction failed'}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT',5000)))
