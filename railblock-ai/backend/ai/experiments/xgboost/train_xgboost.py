import os
import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
from xgboost import XGBClassifier
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
import time

SEED = 42

def train_xgboost():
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

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ],
        remainder='passthrough'
    )

    pipeline = Pipeline([
        ('preprocessor', preprocessor),
        ('classifier', XGBClassifier(n_estimators=100, random_state=SEED, eval_metric='logloss'))
    ])

    print("Training XGBoost...")
    start = time.time()
    pipeline.fit(X_train, y_train)
    train_time = time.time() - start

    model_path = 'ai/experiments/xgboost/xgboost_model.joblib'
    joblib.dump(pipeline, model_path)
    
    return pipeline, X_test, y_test, train_time

if __name__ == '__main__':
    train_xgboost()
