import pickle
import re
from flask import Flask, request, jsonify
from flask_cors import CORS  # Handle cross-origin requests
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer
import nltk
from sklearn.feature_extraction.text import TfidfVectorizer
import firebase_admin
from firebase_admin import credentials, firestore

# Download stopwords if not already available
nltk.download('stopwords')

# Initialize Flask app
app = Flask(__name__)

# Enable CORS for all routes
CORS(app)

# Initialize the PorterStemmer
ps = PorterStemmer()

# Initialize Firebase (Ensure correct path)
cred = credentials.Certificate(r"C:\smd\spam-mail-detection\adminfirebase.json")  
firebase_admin.initialize_app(cred)

# Get Firestore client
db = firestore.client()

# Load the trained model and vectorizer
model_path = r'C:\smd\spam-mail-detection\api\models\spam_model.pkl'
vectorizer_path = r'C:\smd\spam-mail-detection\api\models\tfidf_vectorizer.pkl'

with open(model_path, 'rb') as model_file:
    model = pickle.load(model_file)

with open(vectorizer_path, 'rb') as vectorizer_file:
    vectorizer = pickle.load(vectorizer_file)

# Function to preprocess email text
def preprocess_message(message):
    message = message.lower()
    message = re.sub(r'[^a-zA-Z]', ' ', message)  # Remove non-alphabetic characters
    message = re.sub(r'\s+', ' ', message).strip()  # Remove extra spaces
    message = ' '.join([ps.stem(word) for word in message.split() if word not in stopwords.words('english')])
    return message

# Function to classify and store email in Firestore
def classify_and_store_email(email_content, recipient_email, sender_email, sender_name, prediction):
    recipient_email = recipient_email.lower()  # Normalize for consistency

    # Prepare email data
    email_data = {
        'content': email_content,
        'category': prediction,
        'timestamp': firestore.SERVER_TIMESTAMP,
        'sender': sender_name or "Anonymous",
        'senderEmail': sender_email or "Unknown",
        'receiver': recipient_email,
    }

    # Choose the correct Firestore collection
    collection_name = "Spam" if prediction == "spam" else "Inbox"

    try:
        # Store the email under the recipient's document only in the determined category
        user_ref = db.collection('Users').document(recipient_email)
        user_ref.collection(collection_name).add(email_data)

        print(f"✅ Email stored in Firestore under '{collection_name}' for {recipient_email}")
    except Exception as e:
        print(f"❌ Error storing email in Firestore: {e}")

# Define the /predict API route
@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        print(f"📩 Received Data: {data}")  # Debugging log
        message = data.get('message')
        recipient_email = data.get('recipient_email')
        sender_email = data.get('sender_email')  # Get sender's email
        sender_name = data.get('sender_name')  # Get sender's name

        # Validate inputs
        if not message or not recipient_email or not sender_email:
            return jsonify({"error": "Fields 'message', 'recipient_email', and 'sender_email' are required!"}), 400

        # Preprocess the email
        processed_message = preprocess_message(message)

        # Transform and classify
        transformed_message = vectorizer.transform([processed_message])
        prediction = model.predict(transformed_message)[0]  # Extract string result

        print(f"🔍 Prediction: {prediction}")  # Debugging log

        # Store the classified email only in the correct collection
        classify_and_store_email(message, recipient_email, sender_email, sender_name, prediction)

        return jsonify({'prediction': prediction})

    except Exception as e:
        print(f"⚠️ Error: {str(e)}")
        return jsonify({"error": "An error occurred while processing the request."}), 500

# Run Flask server
if __name__ == '__main__':
    app.run(debug=True)
