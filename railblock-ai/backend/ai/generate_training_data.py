import os
import random
import pandas as pd
import numpy as np

# Seed for reproducibility
SEED = 42
random.seed(SEED)
np.random.seed(SEED)

def generate_synthetic_data(num_samples=5000):
    departments = ['Engineering', 'Signal', 'Electrical', 'TRD', 'Telecom']
    asset_types = ['TRACK', 'SIGNAL', 'POINTS', 'OHE', 'BRIDGE', 'LEVEL_CROSSING']
    task_types = ['INSPECTION', 'REPAIR', 'REPLACEMENT', 'PREVENTIVE', 'OVERHAUL']
    
    data = []
    
    for _ in range(num_samples):
        department = random.choice(departments)
        asset_type = random.choice(asset_types)
        task_type = random.choice(task_types)
        
        severity = random.randint(1, 10)
        assetCriticality = random.randint(1, 10)
        
        # Condition score usually correlates negatively with criticality/severity in a maintenance context (worse = lower? Wait. Let's say 0-100 where lower is worse, or higher is worse. The prompt mentions "worse condition, higher severity...". Let's assume lower conditionScore is worse).
        # Let's say 0-100, lower is worse condition.
        conditionScore = random.randint(10, 100)
        
        safetyCritical = random.choice([True, False])
        
        overdueDays = max(0, int(np.random.normal(5, 15))) # some not overdue, some very overdue
        
        daysSinceLastMaintenance = random.randint(30, 365 * 3)
        assetAgeDays = daysSinceLastMaintenance + random.randint(30, 365 * 10)
        
        daysUntilDue = max(0, int(np.random.normal(15, 30))) if overdueDays == 0 else 0
        
        estimatedDurationMinutes = random.choice([30, 45, 60, 90, 120, 180, 240])
        previousMaintenanceCount = random.randint(0, 10)
        
        # Calculate a latent risk score to determine failure probability
        # Higher risk if: conditionScore is low, severity is high, overdueDays is high, safetyCritical is True, assetCriticality is high
        risk_score = 0
        risk_score += (100 - conditionScore) * 0.3
        risk_score += severity * 2.5
        risk_score += assetCriticality * 2.0
        if safetyCritical:
            risk_score += 10
        risk_score += min(overdueDays, 60) * 0.5
        risk_score += (daysSinceLastMaintenance / 365) * 5
        if daysUntilDue < 7:
            risk_score += (7 - daysUntilDue) * 1.5
            
        # Add some noise
        risk_score += np.random.normal(0, 10)
        
        # Probability of failure
        # Let's scale risk_score to a probability. Typical max risk_score here is ~30+25+20+10+30+15+10 + 10 = ~150
        prob = 1 / (1 + np.exp(-(risk_score - 75) / 15))
        
        failureWithin30Days = 1 if random.random() < prob else 0
        
        data.append({
            'severity': severity,
            'assetCriticality': assetCriticality,
            'conditionScore': conditionScore,
            'safetyCritical': safetyCritical,
            'overdueDays': overdueDays,
            'assetAgeDays': assetAgeDays,
            'daysSinceLastMaintenance': daysSinceLastMaintenance,
            'daysUntilDue': daysUntilDue,
            'estimatedDurationMinutes': estimatedDurationMinutes,
            'previousMaintenanceCount': previousMaintenanceCount,
            'department': department,
            'assetType': asset_type,
            'taskType': task_type,
            'failureWithin30Days': failureWithin30Days
        })
        
    df = pd.DataFrame(data)
    return df

if __name__ == '__main__':
    print("Generating synthetic training data...")
    df = generate_synthetic_data(5500)
    
    os.makedirs('ai/data', exist_ok=True)
    out_path = 'ai/data/training_data.csv'
    df.to_csv(out_path, index=False)
    
    print(f"Generated {len(df)} synthetic records to {out_path}.")
    print("dataset_type = synthetic")
    print("purpose = prototype demonstration")
    print("random_seed = 42")
