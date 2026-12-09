import os
import json
import joblib
import pandas as pd
from train_xgboost import train_xgboost
from evaluate_xgboost import evaluate_model
from sklearn.model_selection import train_test_split

SEED = 42

def compare_models():
    data_path = 'ai/data/training_data.csv'
    df = pd.read_csv(data_path)
    
    categorical_features = ['department', 'assetType', 'taskType']
    numeric_features = ['severity', 'assetCriticality', 'conditionScore', 'overdueDays', 
                        'assetAgeDays', 'daysSinceLastMaintenance', 'daysUntilDue', 'estimatedDurationMinutes', 
                        'previousMaintenanceCount']
    boolean_features = ['safetyCritical']

    X = df[categorical_features + numeric_features + boolean_features]
    y = df['failureWithin30Days']
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=SEED, stratify=y)

    print("Loading Random Forest model...")
    rf_pipeline = joblib.load('ai/model.joblib')
    
    print("Evaluating Random Forest...")
    rf_metrics = evaluate_model(rf_pipeline, X_test, y_test)
    
    print("Training XGBoost...")
    xgb_pipeline, _, _, xgb_train_time = train_xgboost()
    print("Evaluating XGBoost...")
    xgb_metrics = evaluate_model(xgb_pipeline, X_test, y_test)
    
    comparison = {
        "random_forest": rf_metrics,
        "xgboost": xgb_metrics
    }
    
    os.makedirs('artifacts', exist_ok=True)
    with open('artifacts/model_comparison.json', 'w') as f:
        json.dump(comparison, f, indent=2)
        
    print("Comparison saved to artifacts/model_comparison.json")
    print(json.dumps(comparison, indent=2))

if __name__ == '__main__':
    compare_models()
