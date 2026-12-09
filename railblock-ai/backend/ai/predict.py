import sys
import json
import joblib
import pandas as pd
import numpy as np

def get_risk_level(score):
    if score < 20:
        return "LOW"
    elif score < 40:
        return "MODERATE"
    elif score < 60:
        return "HIGH"
    elif score < 80:
        return "VERY_HIGH"
    else:
        return "CRITICAL"

def main():
    try:
        input_data = sys.stdin.read()
        if not input_data.strip():
            print(json.dumps({"error": "Empty input"}))
            sys.exit(1)
        
        request = json.loads(input_data)
        
        tasks = request.get('tasks')
        if tasks is None: # handle single case as well
            tasks = [request]

        if not tasks:
            print(json.dumps({"error": "No tasks provided"}))
            sys.exit(1)

        model_path = 'ai/model.joblib'
        try:
            pipeline = joblib.load(model_path)
        except Exception as e:
            print(json.dumps({"error": f"Model not found or could not be loaded: {str(e)}"}))
            sys.exit(1)

        df = pd.DataFrame(tasks)
        
        # Make predictions
        y_prob = pipeline.predict_proba(df)[:, 1]
        
        # Extract feature importances to simulate explainability
        rf_model = pipeline.named_steps['classifier']
        importances = rf_model.feature_importances_
        
        # Get feature names after preprocessing
        preprocessor = pipeline.named_steps['preprocessor']
        
        # Get categorical feature names
        cat_features = preprocessor.transformers_[1][1].get_feature_names_out(
            preprocessor.transformers_[1][2]
        )
        numeric_features = preprocessor.transformers_[0][2]
        boolean_features = ['safetyCritical'] # remainder
        
        all_feature_names = list(numeric_features) + list(cat_features) + boolean_features
        
        # Calculate base drivers (we will map importances to the original feature names)
        # Note: categorical features are expanded, so we aggregate them back to the original name
        original_features = ['department', 'assetType', 'taskType'] + list(numeric_features) + boolean_features
        
        feature_impact = {}
        for fname, imp in zip(all_feature_names, importances):
            # find original name
            orig = fname
            for cat in ['department', 'assetType', 'taskType']:
                if fname.startswith(cat + '_'):
                    orig = cat
                    break
            feature_impact[orig] = feature_impact.get(orig, 0) + imp
            
        sorted_impact = sorted(feature_impact.items(), key=lambda x: x[1], reverse=True)
        top_drivers = []
        for i, (feat, imp) in enumerate(sorted_impact[:4]):
            impact_str = "HIGH" if i < 2 else "MEDIUM"
            top_drivers.append({
                "feature": feat,
                "impact": impact_str
            })

        # Load metadata
        with open('ai/model_metadata.json', 'r') as f:
            meta = json.load(f)

        predictions = []
        for i, prob in enumerate(y_prob):
            score = int(np.clip(prob * 100, 0, 100))
            level = get_risk_level(score)
            
            pred = {
                "riskScore": score,
                "riskProbability": float(prob),
                "riskLevel": level,
                "drivers": top_drivers,  # For the prototype, we use global top drivers. For instance specific, we'd multiply by feature values (SHAP). We just return top ones.
                "model": {
                    "name": meta["modelName"],
                    "version": meta["version"]
                }
            }
            if 'taskId' in tasks[i]:
                pred['taskId'] = tasks[i]['taskId']
                
            predictions.append(pred)

        print(json.dumps({"predictions": predictions}))
        
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)

if __name__ == '__main__':
    main()
