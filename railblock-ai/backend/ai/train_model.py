import os
import json
import datetime
import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score

SEED = 42

def train_model():
    data_path = 'ai/data/training_data.csv'
    if not os.path.exists(data_path):
        print(f"Error: {data_path} not found. Run generate_training_data.py first.")
        return

    df = pd.read_csv(data_path)
    
    categorical_features = ['department', 'assetType', 'taskType']
    numeric_features = ['severity', 'assetCriticality', 'conditionScore', 'overdueDays', 
                        'assetAgeDays', 'daysSinceLastMaintenance', 'daysUntilDue', 'estimatedDurationMinutes', 
                        'previousMaintenanceCount']
    boolean_features = ['safetyCritical']

    X = df[categorical_features + numeric_features + boolean_features]
    y = df['failureWithin30Days']

    # Splitting with stratification
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=SEED, stratify=y)

    # Preprocessing
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ],
        remainder='passthrough' # pass safetyCritical as is
    )

    # Pipeline
    pipeline = Pipeline([
        ('preprocessor', preprocessor),
        ('classifier', RandomForestClassifier(n_estimators=100, random_state=SEED, class_weight='balanced'))
    ])

    print("Training RandomForestClassifier...")
    pipeline.fit(X_train, y_train)

    # Evaluation
    y_pred = pipeline.predict(X_test)
    y_prob = pipeline.predict_proba(X_test)[:, 1]

    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    roc_auc = roc_auc_score(y_test, y_prob)

    print("\n--- Model Evaluation Report ---")
    print("Dataset:")
    print("Synthetic maintenance dataset\n")
    print(f"Training samples:\n{len(X_train)}\n")
    print(f"Testing samples:\n{len(X_test)}\n")
    print(f"Accuracy:\n{accuracy:.4f}\n")
    print(f"Precision:\n{precision:.4f}\n")
    print(f"Recall:\n{recall:.4f}\n")
    print(f"F1:\n{f1:.4f}\n")
    print(f"ROC-AUC:\n{roc_auc:.4f}\n")

    # Save model
    model_path = 'ai/model.joblib'
    joblib.dump(pipeline, model_path)
    print(f"Model saved to {model_path}")

    # Feature schema
    feature_schema = {
        "categorical_features": categorical_features,
        "numeric_features": numeric_features,
        "boolean_features": boolean_features
    }
    with open('ai/feature_schema.json', 'w') as f:
        json.dump(feature_schema, f, indent=2)

    # Model metadata
    model_metadata = {
        "modelName": "maintenance-risk-random-forest",
        "version": "1.0.0",
        "algorithm": "RandomForestClassifier",
        "datasetType": "synthetic",
        "datasetPurpose": "prototype demonstration",
        "randomSeed": SEED,
        "trainedAt": datetime.datetime.utcnow().isoformat() + "Z",
        "features": categorical_features + numeric_features + boolean_features,
        "target": "failureWithin30Days",
        "metrics": {
            "accuracy": accuracy,
            "precision": precision,
            "recall": recall,
            "f1": f1,
            "rocAuc": roc_auc
        }
    }
    with open('ai/model_metadata.json', 'w') as f:
        json.dump(model_metadata, f, indent=2)
    print("Metadata saved to ai/model_metadata.json")

if __name__ == '__main__':
    train_model()
