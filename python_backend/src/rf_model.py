from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib
import os

def train_rf_model(X, y):
    """Train Random Forest for multi-class attack classification."""
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y)
    print(f'Train: {len(X_train):,} | Test: {len(X_test):,}')
    model = RandomForestClassifier(
        n_estimators=200,
        max_depth=15,
        class_weight='balanced',  # handle attack class imbalance
        n_jobs=-1,
        random_state=42,
        verbose=1
    )
    model.fit(X_train, y_train)
    os.makedirs('models', exist_ok=True)
    joblib.dump(model, 'models/random_forest.pkl')
    print('Saved: models/random_forest.pkl')
    return model, X_test, y_test
