import firebase_admin
from firebase_admin import credentials, firestore
import os

# Initialize Firebase at the start of the script
json_path = os.path.abspath("SMD/spam-mail-detection/adminfirebase.json")

if not firebase_admin._apps:
    cred = credentials.Certificate(json_path)
    firebase_admin.initialize_app(cred)

db = firestore.client()

# Example usage
users_ref = db.collection("Users")
docs = users_ref.get()

for doc in docs:
    print(f"{doc.id} => {doc.to_dict()}")
